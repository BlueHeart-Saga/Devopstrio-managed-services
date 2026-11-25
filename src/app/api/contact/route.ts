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
      toEmail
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

      emailSubject = `MSP Enterprise Consultation Request: ${targetCompany || contactName}`;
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
