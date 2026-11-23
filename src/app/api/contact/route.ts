import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
  generateContactEmailHtml,
  generateConsultationEmailHtml,
  generateThankYouEmailHtml,
  ThankYouEmailProps,
} from '@/lib/email-templates';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      type,
      name,
      fullName,
      email,
      workEmail,
      phone,
      company,
      companyName,
      message,
      challenges,
      country,
      businessSize,
      selectedServices,
      primaryCloud,
      timeline,
      meetingPreference,
      requestNda,
      toEmail
    } = body;

    const contactName = fullName || name;
    const contactEmail = workEmail || email;
    const targetCompany = companyName || company;

    if (!contactName || !contactEmail) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    const smtpServer = process.env.SMTP_SERVER || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT) || 587;
    const smtpUser = process.env.SMTP_USER || 'devopstrioglobal@gmail.com';
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpPass) {
      console.warn("SMTP_PASS is not configured in environment variables.");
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

    const isConsultation = type === 'consultation' || !!(primaryCloud || timeline || businessSize);
    let htmlContent = '';
    let emailSubject = '';
    let thankYouFormType: ThankYouEmailProps['formType'] = 'Contact Inquiry';
    let referenceDetails: Array<{ label: string; value: string }> = [];

    if (isConsultation) {
      const servicesArray = Array.isArray(selectedServices) ? selectedServices : (selectedServices ? [selectedServices] : ['Cloud Architecture & Ops']);
      htmlContent = generateConsultationEmailHtml({
        fullName: contactName,
        workEmail: contactEmail,
        phone,
        companyName: targetCompany || 'Not provided',
        country: country || 'United Kingdom',
        businessSize: businessSize || 'Mid-Market',
        selectedServices: servicesArray,
        primaryCloud: primaryCloud || 'Multi-Cloud',
        timeline: timeline || 'Within 30 Days',
        meetingPreference: meetingPreference || 'Video Conference (Teams / Meet)',
        requestNda: Boolean(requestNda),
        challenges: challenges || message,
      });

      emailSubject = `MSP Consultation Request: ${targetCompany || contactName}`;
      thankYouFormType = 'Consultation Request';
      referenceDetails = [
        { label: 'Organization', value: targetCompany || 'Not provided' },
        { label: 'Work Email', value: contactEmail },
        ...(phone ? [{ label: 'Direct Phone', value: phone }] : []),
        { label: 'Primary Cloud', value: primaryCloud || 'Multi-Cloud' },
        { label: 'Timeline', value: timeline || 'Within 30 Days' },
        { label: 'Services Scope', value: servicesArray.join(', ') },
        { label: 'NDA Requested', value: requestNda ? 'Yes' : 'Standard' },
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

      emailSubject = `New Managed Services Contact Request: ${contactName}`;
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

    const destinationEmail = toEmail || process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@devopstrioglobal.com';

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
        subject: `Confirmation: Devopstrio Managed Services Inquiry (${contactName})`,
        html: thankYouHtml,
      }),
    ]);

    results.forEach((res, idx) => {
      if (res.status === 'rejected') {
        console.warn(`Email dispatch #${idx + 1} issue:`, res.reason);
      }
    });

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
