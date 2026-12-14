/**
 * Devopstrio Managed Services (MSP) Enterprise Email Templates
 * Standardized HTML Email System for Contact and Technical Consultation Requests
 */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://msp.devopstrio.co.uk';
const TOP_BANNER_URL = `${SITE_URL}/webp/topbanner.webp`;
const PARTNERS_URL = `https://devopstrio.co.uk/webp/partners.webp`;

interface BaseEmailProps {
  title: string;
  badgeText: string;
  tableRows: Array<{ label: string; value: string; isLink?: boolean; linkUrl?: string }>;
  messageTitle?: string;
  messageContent?: string;
}

function renderBaseTemplate({ title, badgeText, tableRows, messageTitle, messageContent }: BaseEmailProps): string {
  const rowsHtml = tableRows
    .map(
      (row, idx) => `
      <tr style="background-color: ${idx % 2 === 0 ? '#ffffff' : '#fcfcfd'};">
        <td style="padding: 12px 18px; border-bottom: 1px solid #eaecf0; width: 35%; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px; font-weight: 600; color: #475467; text-transform: uppercase; letter-spacing: 0.4px;">
          ${row.label}
        </td>
        <td style="padding: 12px 18px; border-bottom: 1px solid #eaecf0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; font-weight: 500; color: #101828;">
          ${
            row.isLink && row.linkUrl
              ? `<a href="${row.linkUrl}" style="color: #e11d48; text-decoration: none; font-weight: 600;">${row.value}</a>`
              : row.value || '<span style="color: #98a2b3; font-style: italic;">Not provided</span>'
          }
        </td>
      </tr>
    `
    )
    .join('');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td, a, span, font { font-family: Arial, sans-serif !important; }
  </style>
  <![endif]-->
  <style type="text/css">
    span.MsoHyperlink, span.MsoHyperlinkFollowed {
      mso-style-priority: 99 !important;
      color: inherit !important;
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f4f4f5; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 640px; background-color: #ffffff; border: 1px solid #e4e4e7; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);">
          
          <!-- Top Header Brand Section -->
          <tr>
            <td style="padding: 24px 36px; background-color: #09090b; text-align: left; border-bottom: 3px solid #e11d48;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <span style="font-size: 20px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                      Devopstrio <span style="color: #e11d48; font-weight: 400; font-size: 15px; letter-spacing: 2px;">MANAGED SERVICES</span>
                    </span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; padding: 4px 10px; background-color: rgba(225, 29, 72, 0.15); border: 1px solid rgba(225, 29, 72, 0.4); border-radius: 6px; font-size: 11px; font-weight: 700; color: #f43f5e; text-transform: uppercase; letter-spacing: 1px;">
                      24/7/365 NOC / SOC
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Banner Title -->
          <tr>
            <td style="padding: 24px 36px 16px 36px; background-color: #ffffff; border-bottom: 1px solid #f4f4f5;">
              <div style="display: inline-block; padding: 4px 12px; background-color: #fef2f2; border: 1px solid #fecdd3; border-radius: 6px; font-size: 11px; font-weight: 700; color: #e11d48; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;">
                ${badgeText}
              </div>
              <h1 style="margin: 0; font-size: 20px; font-weight: 700; color: #09090b; letter-spacing: -0.3px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                ${title}
              </h1>
              <p style="margin: 6px 0 0 0; font-size: 13px; color: #71717a; font-weight: 500;">
                Automated submission notification from Devopstrio Managed Services Portal
              </p>
            </td>
          </tr>

          <!-- Details Table -->
          <tr>
            <td style="padding: 24px 36px; background-color: #ffffff;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1px solid #eaecf0; border-radius: 10px; overflow: hidden; border-collapse: separate; border-spacing: 0;">
                <tbody>
                  ${rowsHtml}
                </tbody>
              </table>

              ${
                messageContent
                  ? `
                <div style="margin-top: 24px;">
                  <h3 style="margin: 0 0 10px 0; font-size: 12px; font-weight: 700; color: #52525b; text-transform: uppercase; letter-spacing: 0.8px;">
                    ${messageTitle || 'Operational Requirements & Message'}
                  </h3>
                  <div style="background-color: #fafafa; border: 1px solid #e4e4e7; border-radius: 10px; padding: 18px 20px; color: #18181b; font-size: 14px; line-height: 1.6; white-space: pre-wrap; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">${messageContent}</div>
                </div>
              `
                  : ''
              }
            </td>
          </tr>

          <!-- Collaborating Partners Section -->
          <tr>
            <td style="padding: 28px 24px 20px 24px; background-color: #ffffff; text-align: center; border-top: 1px solid #f4f4f5;">
              <div style="font-size: 13px; font-weight: 700; color: #e11d48; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 14px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                ENTERPRISES & PARTNERS TRUSTING DEVOPSTRIO
              </div>
              <img src="${PARTNERS_URL}" alt="Collaborating Partners & Clients" style="width: 92%; max-width: 520px; height: auto; display: block; margin: 0 auto; border: 0;" />
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #ffffff; padding: 24px 0 0 0; text-align: center; border-top: 1px solid #e5e7eb;">
              
              <!-- Legal Links -->
              <div style="margin-bottom: 10px; font-size: 13px; font-weight: 500; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                <a href="${SITE_URL}/privacy-policy" style="color: #374151; text-decoration: none; margin: 0 8px;">Privacy Policy</a>
                <a href="${SITE_URL}/terms" style="color: #374151; text-decoration: none; margin: 0 8px;">Terms of Service</a>
                <a href="${SITE_URL}/cookies" style="color: #374151; text-decoration: none; margin: 0 8px;">Cookie Policy</a>
              </div>

              <!-- Address & Copyright -->
              <p style="margin: 0 0 6px 0; font-size: 13px; font-weight: 600; color: #111827; line-height: 1.5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                Copyright 2026 Devopstrio Ltd. All rights reserved.
              </p>
              <p style="margin: 0 0 24px 0; font-size: 13px; color: #4b5563; line-height: 1.5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                128, City Road, London, EC1V 2NX, United Kingdom<br/>
                Global Operations: London &bull; Wilmington &bull; Chennai
              </p>

              <!-- Bottom Gradient Bar -->
              <div style="height: 14px; width: 100%; margin: 0; padding: 0; background-color: #e11d48; background: linear-gradient(90deg, #581c87 0%, #9d174d 40%, #e11d48 70%, #f97316 100%);"></div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

// 1. Contact Form Template (Admin Notification)
export function generateContactEmailHtml(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  services?: string;
  message?: string;
}) {
  const tableRows: Array<{ label: string; value: string; isLink?: boolean; linkUrl?: string }> = [
    { label: 'Full Name', value: data.name },
    { label: 'Corporate Email', value: data.email, isLink: true, linkUrl: `mailto:${data.email}` },
  ];

  if (data.phone && data.phone.trim()) {
    tableRows.push({ label: 'Phone Number', value: data.phone, isLink: true, linkUrl: `tel:${data.phone}` });
  }
  if (data.company && data.company.trim()) {
    tableRows.push({ label: 'Company / Org', value: data.company });
  }
  if (data.services && data.services.trim()) {
    tableRows.push({ label: 'Service Scope', value: data.services });
  }

  return renderBaseTemplate({
    title: 'New MSP Contact Request',
    badgeText: 'MSP Contact Portal',
    tableRows,
    messageTitle: 'Message & Operational Details',
    messageContent: data.message || 'No additional details provided.',
  });
}

// 2. Consultation Form Template (Admin Notification)
export function generateConsultationEmailHtml(data: {
  fullName: string;
  workEmail: string;
  phone?: string;
  companyName: string;
  companyWebsite?: string;
  jobTitle?: string;
  country: string;
  businessSize: string;
  selectedServices: string[];
  primaryCloud: string;
  currentEnvironment?: string[];
  existingInfrastructure?: string;
  timeline: string;
  budgetRange?: string;
  meetingPreference: string;
  preferredDateTime?: string;
  requestNda?: boolean;
  challenges?: string;
  projectRequirements?: string;
  conditionalDetails?: string;
  additionalComments?: string;
}) {
  const tableRows: Array<{ label: string; value: string; isLink?: boolean; linkUrl?: string }> = [
    { label: 'Lead Contact', value: data.fullName },
    { label: 'Corporate Email', value: data.workEmail, isLink: true, linkUrl: `mailto:${data.workEmail}` },
  ];

  if (data.phone && data.phone.trim()) {
    tableRows.push({ label: 'Direct Phone', value: data.phone, isLink: true, linkUrl: `tel:${data.phone}` });
  }
  if (data.jobTitle && data.jobTitle.trim()) {
    tableRows.push({ label: 'Job Title / Role', value: data.jobTitle });
  }
  tableRows.push({ label: 'Company / Org', value: data.companyName });
  if (data.companyWebsite && data.companyWebsite.trim()) {
    const url = data.companyWebsite.startsWith('http') ? data.companyWebsite : `https://${data.companyWebsite}`;
    tableRows.push({ label: 'Company Website', value: data.companyWebsite, isLink: true, linkUrl: url });
  }
  tableRows.push(
    { label: 'Location / Region', value: data.country },
    { label: 'Organization Scale', value: data.businessSize },
    { label: 'Services Scope', value: data.selectedServices.join(', ') },
    { label: 'Primary Cloud', value: data.primaryCloud }
  );

  if (data.currentEnvironment && data.currentEnvironment.length > 0) {
    tableRows.push({ label: 'Technology Environment', value: data.currentEnvironment.join(', ') });
  }
  if (data.existingInfrastructure) {
    tableRows.push({ label: 'Existing Infrastructure', value: data.existingInfrastructure });
  }
  if (data.budgetRange) {
    tableRows.push({ label: 'Budget Range', value: data.budgetRange });
  }
  tableRows.push(
    { label: 'Engagement Timeline', value: data.timeline },
    { label: 'Meeting Format', value: data.meetingPreference }
  );
  if (data.preferredDateTime) {
    tableRows.push({ label: 'Preferred Date & Time', value: data.preferredDateTime });
  }
  if (data.requestNda !== undefined) {
    tableRows.push({ label: 'Mutual NDA Status', value: data.requestNda ? 'Requested — Prepare Mutual NDA' : 'Standard Confidentiality' });
  }

  const combinedNotes = [
    data.challenges ? `Challenges:\n${data.challenges}` : '',
    data.projectRequirements ? `Project Requirements:\n${data.projectRequirements}` : '',
    data.conditionalDetails ? `Technical Specifications:\n${data.conditionalDetails}` : '',
    data.additionalComments ? `Additional Comments:\n${data.additionalComments}` : '',
  ].filter(Boolean).join('\n\n');

  return renderBaseTemplate({
    title: `Enterprise Consultation Request: ${data.companyName}`,
    badgeText: 'MSP Technical Discovery',
    tableRows,
    messageTitle: 'Technology Scope & Technical Requirements',
    messageContent: combinedNotes || 'No specific challenges detailed.',
  });
}

// 3. Thank You / Auto-reply Confirmation Template (Sent to Submitter)
export interface ThankYouEmailProps {
  name: string;
  formType: 'Contact Inquiry' | 'Consultation Request' | 'Assessment Request' | 'General Inquiry';
  referenceDetails?: Array<{ label: string; value: string }>;
}

export function generateThankYouEmailHtml({ name, formType, referenceDetails }: ThankYouEmailProps): string {
  const customMessage = {
    'Contact Inquiry': 'Thank you for reaching out to Devopstrio Managed Services. Our cloud architecture and operations team has received your message and will review your inquiry shortly.',
    'Consultation Request': 'Thank you for scheduling an architecture discovery consultation with Devopstrio Managed Services. Our Senior Solutions Architects have logged your environment details and will review your requirements prior to our call.',
    'Assessment Request': 'Thank you for requesting a free IT &amp; Cloud Assessment from Devopstrio Managed Services. A senior solutions architect will review your details and contact you to arrange the discovery phase.',
    'General Inquiry': 'Thank you for contacting Devopstrio Managed Services. We have received your submission and will get back to you as soon as possible.',
  }[formType] || 'Thank you for contacting Devopstrio Managed Services.';

  const referenceRowsHtml = referenceDetails && referenceDetails.length > 0
    ? referenceDetails.map((row, idx) => `
      <tr style="background-color: ${idx % 2 === 0 ? '#ffffff' : '#fcfcfd'};">
        <td style="padding: 10px 16px; border-bottom: 1px solid #eaecf0; width: 35%; font-size: 12px; font-weight: 600; color: #475467; text-transform: uppercase;">
          ${row.label}
        </td>
        <td style="padding: 10px 16px; border-bottom: 1px solid #eaecf0; font-size: 13px; font-weight: 500; color: #101828;">
          ${row.value || 'Provided'}
        </td>
      </tr>
    `).join('')
    : '';

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Contacting Devopstrio Managed Services</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f4f4f5; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 640px; background-color: #ffffff; border: 1px solid #e4e4e7; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);">
          
          <!-- Top Header -->
          <tr>
            <td style="padding: 24px 36px; background-color: #09090b; text-align: left; border-bottom: 3px solid #e11d48;">
              <span style="font-size: 20px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                Devopstrio <span style="color: #e11d48; font-weight: 400; font-size: 15px; letter-spacing: 2px;">MANAGED SERVICES</span>
              </span>
            </td>
          </tr>

          <!-- Thank You Message Body -->
          <tr>
            <td style="padding: 32px 36px 20px 36px; background-color: #ffffff;">
              <div style="display: inline-block; padding: 4px 12px; background-color: #fef2f2; border: 1px solid #fecdd3; border-radius: 20px; font-size: 11px; font-weight: 700; color: #e11d48; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px;">
                CONFIRMATION RECEIPT
              </div>
              <h1 style="margin: 0 0 10px 0; font-size: 22px; font-weight: 800; color: #09090b; letter-spacing: -0.4px;">
                Thank You, ${name}!
              </h1>
              <p style="margin: 0 0 20px 0; font-size: 15px; color: #3f3f46; line-height: 1.6; font-weight: 400;">
                ${customMessage}
              </p>

              <div style="background-color: #fafafa; border: 1px solid #f4f4f5; border-left: 4px solid #e11d48; border-radius: 4px; padding: 16px 20px; margin-bottom: 24px;">
                <p style="margin: 0 0 4px 0; font-size: 13px; font-weight: 700; color: #09090b;">
                  What Happens Next?
                </p>
                <p style="margin: 0; font-size: 13px; color: #52525b; line-height: 1.5;">
                  A Senior Solutions Architect will review your submission and contact you within <strong>2 business hours</strong> (during operations hours) to confirm next steps or meeting coordinates.
                </p>
              </div>

              ${referenceRowsHtml ? `
                <div style="margin-top: 20px; margin-bottom: 20px;">
                  <h3 style="margin: 0 0 10px 0; font-size: 12px; font-weight: 700; color: #71717a; text-transform: uppercase; letter-spacing: 0.8px;">
                    Submission Summary
                  </h3>
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1px solid #eaecf0; border-radius: 10px; overflow: hidden; border-collapse: separate; border-spacing: 0;">
                    <tbody>
                      ${referenceRowsHtml}
                    </tbody>
                  </table>
                </div>
              ` : ''}

              <!-- Direct Action Buttons -->
              <div style="padding-top: 14px; margin-bottom: 24px; text-align: center;">
                <table align="center" cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                  <tr>
                    <td align="center" style="padding: 6px;">
                      <a href="${SITE_URL}/services" target="_blank" style="display: inline-block; padding: 13px 26px; background-color: #e11d48; color: #ffffff !important; text-decoration: none !important; font-size: 13px; font-weight: 700; border-radius: 10px; text-transform: uppercase; letter-spacing: 0.8px;">
                        Explore Managed Services &rarr;
                      </a>
                    </td>
                    <td align="center" style="padding: 6px;">
                      <a href="${SITE_URL}/pricing" target="_blank" style="display: inline-block; padding: 13px 26px; background-color: #09090b; color: #ffffff !important; text-decoration: none !important; font-size: 13px; font-weight: 700; border-radius: 10px; border: 1px solid #27272a; text-transform: uppercase; letter-spacing: 0.8px;">
                        View MSP Pricing
                      </a>
                    </td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>

          <!-- Collaborating Partners -->
          <tr>
            <td style="padding: 28px 24px 20px 24px; background-color: #ffffff; text-align: center; border-top: 1px solid #f4f4f5;">
              <div style="font-size: 13px; font-weight: 700; color: #e11d48; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 14px;">
                COMPANIES THAT ALREADY COLLABORATE WITH US
              </div>
              <img src="${PARTNERS_URL}" alt="Collaborating Partners & Clients" style="width: 92%; max-width: 520px; height: auto; display: block; margin: 0 auto; border: 0;" />
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #ffffff; padding: 24px 0 0 0; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0 0 4px 0; font-size: 12px; font-weight: 600; color: #111827;">
                Copyright 2026 Devopstrio Ltd. All rights reserved.
              </p>
              <p style="margin: 0 0 20px 0; font-size: 12px; color: #374151;">
                128, City Road, London, EC1V 2NX, United Kingdom
              </p>
              <div style="height: 12px; width: 100%; margin: 0; padding: 0; background-color: #e11d48; background: linear-gradient(90deg, #581c87 0%, #9d174d 40%, #e11d48 70%, #f97316 100%);"></div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}
