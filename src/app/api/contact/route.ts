import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
  generateContactEmailHtml,
  generateConsultationEmailHtml,
  generateThankYouEmailHtml,
  ThankYouEmailProps,
} from '@/lib/email-templates';

// Where enquiries go. Fixed on the server: callers can never choose the recipient.
const ADMIN_EMAIL = process.env.CONTACT_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@devopstrioglobal.com';

const MAX_BODY_BYTES = 20_000;
const MAX_FIELD = 300;
const MAX_LONG_FIELD = 5_000;
const LONG_FIELDS = new Set(['message', 'challenges', 'projectRequirements', 'conditionalDetails', 'additionalComments', 'existingInfrastructure', 'details']);
const EMAIL_RE = /^[^\s@<>"'&()]+@[^\s@<>"'&()]+\.[a-z]{2,}$/i;

// Simple per-instance rate limit: 5 submissions per IP per 10 minutes.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  }
  return recent.length > RATE_MAX;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Trim, cap the length and HTML-escape every string the caller sent, so nothing
// they type can add markup or links to the emails.
function sanitize(value: unknown, key = ''): unknown {
  if (typeof value === 'string') {
    return escapeHtml(value.trim().slice(0, LONG_FIELDS.has(key) ? MAX_LONG_FIELD : MAX_FIELD));
  }
  if (typeof value === 'boolean' || typeof value === 'number') return value;
  if (Array.isArray(value)) return value.slice(0, 30).map((v) => sanitize(v, key)).filter((v) => typeof v === 'string' && v);
  return undefined;
}

// Plain-text version for email subject lines (no HTML entities, no line breaks).
function plain(value: unknown): string {
  return typeof value === 'string' ? value.replace(/[\r\n]+/g, ' ').trim().slice(0, 120) : '';
}

export async function POST(req: Request) {
  try {
    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
    if (rateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });
    }

    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request is too large.' }, { status: 413 });
    }
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
    }

    // Hidden honeypot field: real visitors never fill it in.
    if (typeof parsed.website_url === 'string' && parsed.website_url.trim()) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const body: Record<string, any> = {};
    for (const [key, value] of Object.entries(parsed)) {
      const clean = sanitize(value, key);
      if (clean !== undefined) body[key] = clean;
    }

    const {
      type,
      name,
      fullName,
      firstName,
      lastName,
      email,
      workEmail,
      phone,
      company,
      companyName,
      companyWebsite,
      jobTitle,
      message,
      challenges,
      projectRequirements,
      conditionalDetails,
      country,
      businessSize,
      selectedServices,
      primaryCloud,
      currentEnvironment,
      existingInfrastructure,
      budgetRange,
      timeline,
      meetingPreference,
      preferredDateTime,
      preferredDate,
      preferredTime,
      additionalComments,
      requestNda,
      numUsers,
      cloudPlatforms,
      assessmentObjective,
      details,
    } = body;

    const contactName = fullName || (firstName && lastName ? `${firstName} ${lastName}` : firstName) || name;
    const contactEmail = workEmail || email;
    const targetCompany = companyName || company;

    if (!contactName || !contactEmail) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }
    if (typeof contactEmail !== 'string' || !EMAIL_RE.test(contactEmail)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const rawName = plain(parsed.fullName) || plain(parsed.firstName && parsed.lastName ? `${parsed.firstName} ${parsed.lastName}` : parsed.firstName) || plain(parsed.name);
    const rawCompany = plain(parsed.companyName) || plain(parsed.company);

    const smtpServer = process.env.SMTP_SERVER || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT) || 587;
    const smtpUser = process.env.SMTP_USER || 'devopstrioglobal@gmail.com';
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpPass) {
      console.error('SMTP_PASS is not configured; enquiry emails cannot be sent.');
      return NextResponse.json(
        { error: 'We could not send your message right now. Please email info@devopstrioglobal.com or call +44 1784 640216.' },
        { status: 503 }
      );
    }

    // Configure nodemailer transporter
    const transporter = nodemailer.createTransport({
      host: smtpServer,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const isAssessment = type === 'assessment';
    const isConsultation = !isAssessment && (type === 'consultation' || !!(primaryCloud || timeline || businessSize));
    let htmlContent = '';
    let emailSubject = '';
    let thankYouFormType: ThankYouEmailProps['formType'] = 'Contact Inquiry';
    let referenceDetails: Array<{ label: string; value: string }> = [];

    if (isConsultation) {
      const servicesArray = Array.isArray(selectedServices) ? selectedServices : (selectedServices ? [selectedServices] : ['Cloud Architecture & Ops']);
      const formattedPreferredDate = preferredDateTime || (preferredDate ? `${preferredDate} ${preferredTime || ''}`.trim() : undefined);
      
      htmlContent = generateConsultationEmailHtml({
        fullName: contactName,
        workEmail: contactEmail,
        phone,
        companyName: targetCompany || 'Not provided',
        companyWebsite,
        jobTitle,
        country: country || 'United Kingdom',
        businessSize: businessSize || 'Mid-Market',
        selectedServices: servicesArray,
        primaryCloud: primaryCloud || 'Multi-Cloud',
        currentEnvironment: Array.isArray(currentEnvironment) ? currentEnvironment : (currentEnvironment ? [currentEnvironment] : undefined),
        existingInfrastructure,
        timeline: timeline || 'Within 30 Days',
        budgetRange,
        meetingPreference: meetingPreference || 'Video Conference (Teams / Meet)',
        preferredDateTime: formattedPreferredDate,
        requestNda: Boolean(requestNda),
        challenges: challenges || message,
        projectRequirements,
        conditionalDetails,
        additionalComments,
      });

      emailSubject = `MSP Enterprise Consultation Request: ${rawCompany || rawName}`;
      thankYouFormType = 'Consultation Request';
      referenceDetails = [
        { label: 'Organization', value: targetCompany || 'Not provided' },
        { label: 'Work Email', value: contactEmail },
        ...(phone ? [{ label: 'Direct Phone', value: phone }] : []),
        ...(jobTitle ? [{ label: 'Role / Job Title', value: jobTitle }] : []),
        { label: 'Services Scope', value: servicesArray.join(', ') },
        { label: 'Primary Cloud', value: primaryCloud || 'Multi-Cloud' },
        ...(budgetRange ? [{ label: 'Budget Range', value: budgetRange }] : []),
        { label: 'Timeline', value: timeline || 'Within 30 Days' },
        { label: 'Meeting Format', value: meetingPreference || 'Video Conference' },
        ...(formattedPreferredDate ? [{ label: 'Preferred Schedule', value: formattedPreferredDate }] : []),
        { label: 'NDA Status', value: requestNda ? 'Mutual NDA Requested' : 'Standard Confidentiality' },
      ];
    } else if (isAssessment) {
      const objectiveLabels: Record<string, string> = {
        'cost-and-security': 'Cost Reduction &amp; Security',
        'cyber-essentials': 'Cyber Essentials Readiness',
        'cloud-modernization': 'Cloud Modernization &amp; SRE',
        'it-helpdesk': 'Workplace IT &amp; Device Management',
      };
      const objective = objectiveLabels[assessmentObjective] || assessmentObjective || 'Not specified';
      htmlContent = generateContactEmailHtml({
        name: contactName,
        email: contactEmail,
        phone,
        company: targetCompany,
        services: `Free IT &amp; Cloud Assessment: ${objective}`,
        message: [
          `Users: ${numUsers || 'Not specified'}`,
          `Primary platform: ${cloudPlatforms || 'Not specified'}`,
          `Assessment objective: ${objective}`,
          '',
          details || 'No additional details provided.',
        ].join('\n'),
      });

      emailSubject = `IT & Cloud Assessment Request: ${rawCompany || rawName}`;
      thankYouFormType = 'Assessment Request';
      referenceDetails = [
        { label: 'Contact Name', value: contactName },
        { label: 'Work Email', value: contactEmail },
        ...(phone ? [{ label: 'Phone Number', value: phone }] : []),
        ...(targetCompany ? [{ label: 'Company', value: targetCompany }] : []),
        { label: 'Users', value: numUsers || 'Not specified' },
        { label: 'Primary Platform', value: cloudPlatforms || 'Not specified' },
        { label: 'Assessment Objective', value: objective },
      ];
    } else {
      const servicesList = selectedServices && (Array.isArray(selectedServices) ? selectedServices.join(', ') : selectedServices) || 'General Managed Services Inquiry';
      htmlContent = generateContactEmailHtml({
        name: contactName,
        email: contactEmail,
        phone,
        company: targetCompany,
        services: servicesList,
        message,
      });

      emailSubject = `New Managed Services Contact Request: ${rawName}`;
      thankYouFormType = 'Contact Inquiry';
      referenceDetails = [
        { label: 'Contact Name', value: contactName },
        { label: 'Corporate Email', value: contactEmail },
        ...(phone ? [{ label: 'Phone Number', value: phone }] : []),
        ...(targetCompany ? [{ label: 'Company', value: targetCompany }] : []),
        { label: 'Inquiry Scope', value: servicesList },
      ];
    }

    const thankYouHtml = generateThankYouEmailHtml({
      name: contactName,
      formType: thankYouFormType,
      referenceDetails,
    });

    const destinationEmail = ADMIN_EMAIL;

    // Dispatch Admin Notification and Confirmation Concurrently
    const results = await Promise.allSettled([
      transporter.sendMail({
        from: `"Devopstrio MSP" <${smtpUser}>`,
        to: destinationEmail,
        replyTo: contactEmail,
        subject: emailSubject,
        html: htmlContent,
      }),
      transporter.sendMail({
        from: `"Devopstrio MSP" <${smtpUser}>`,
        to: contactEmail,
        replyTo: destinationEmail,
        subject: `Confirmation: Devopstrio Managed Services Inquiry (${rawName})`,
        html: thankYouHtml,
      }),
    ]);

    results.forEach((res, idx) => {
      if (res.status === 'rejected') {
        console.error(`Email dispatch #${idx + 1} failed:`, res.reason instanceof Error ? res.reason.message : 'unknown error');
      }
    });

    // If the notification to our team failed, the enquiry is lost: tell the visitor.
    if (results[0].status === 'rejected') {
      return NextResponse.json(
        { error: 'We could not send your message right now. Please email info@devopstrioglobal.com or call +44 1784 640216.' },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Inquiry and confirmation email dispatched successfully.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error dispatching contact email:', error);
    return NextResponse.json(
      { error: 'Failed to process inquiry email' },
      { status: 500 }
    );
  }
}
