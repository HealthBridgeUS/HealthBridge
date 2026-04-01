import { Resend } from 'resend';

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY environment variable is not set');
  }
  return {
    client: new Resend(apiKey),
    fromEmail: process.env.RESEND_FROM_EMAIL || 'noreply@healthbridgeus.com'
  };
}

const EMAIL_LOGO_URL = 'https://healthbridgeus.com/healthbridge-logo.png';
const INSTAGRAM_URL = 'https://www.instagram.com/health_bridge_us/';
const WEBSITE_URL = 'https://healthbridgeus.com';

// Warm cream & earthy brown palette
// --cream-bg:   #fdf6ee   page background
// --card-bg:    #fffaf4   card surface
// --brown-dark: #5c3d2e   header / headings
// --brown-mid:  #8b5e3c   accents / borders
// --brown-soft: #c49a6c   subtle highlights
// --text-main:  #3d2b1f   body text
// --text-muted: #7a5c47   muted text

function emailHeader(): string {
  return `
    <div style="background: linear-gradient(135deg, #5c3d2e 0%, #8b5e3c 100%); padding: 32px 20px 28px; text-align: center; border-radius: 16px 16px 0 0; position: relative; overflow: hidden;">
      <!-- decorative leaf dots -->
      <div style="position: absolute; top: -18px; left: -18px; width: 80px; height: 80px; border-radius: 50%; background: rgba(196,154,108,0.15);"></div>
      <div style="position: absolute; bottom: -24px; right: -16px; width: 100px; height: 100px; border-radius: 50%; background: rgba(196,154,108,0.12);"></div>
      <img src="${EMAIL_LOGO_URL}" alt="HealthBridge" style="width: 64px; height: 64px; border-radius: 14px; margin-bottom: 14px; display: block; margin-left: auto; margin-right: auto; border: 2px solid rgba(255,250,244,0.25);" />
      <h1 style="color: #fdf6ee; margin: 0; font-size: 26px; font-weight: 700; letter-spacing: 0.3px;">HealthBridge</h1>
      <p style="color: rgba(253,246,238,0.8); margin: 6px 0 0 0; font-size: 13px; letter-spacing: 0.5px;">Healthcare Resources for Everyone</p>
    </div>`;
}

function emailFooter(extra?: string): string {
  return `
    <div style="background: #f5ebe0; border-top: 1px solid #e8d5c0; text-align: center; padding: 24px 20px; border-radius: 0 0 16px 16px;">
      ${extra ? `<p style="color: #7a5c47; font-size: 12px; margin: 0 0 14px 0;">${extra}</p>` : ''}
      <div style="margin: 0 0 16px 0;">
        <a href="${WEBSITE_URL}" style="display: inline-block; margin: 0 6px; padding: 8px 18px; background: #8b5e3c; border-radius: 20px; color: #fdf6ee; text-decoration: none; font-size: 13px; font-weight: 500;">Website</a>
        <a href="${INSTAGRAM_URL}" style="display: inline-block; margin: 0 6px; padding: 8px 18px; background: #c49a6c; border-radius: 20px; color: #fdf6ee; text-decoration: none; font-size: 13px; font-weight: 500;">Instagram</a>
      </div>
      <p style="margin: 0; color: #a07850; font-size: 12px;">HealthBridge &mdash; Connecting Communities with Healthcare</p>
    </div>`;
}

function emailWrapper(body: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: Georgia, 'Times New Roman', serif; line-height: 1.7; color: #3d2b1f; max-width: 600px; margin: 0 auto; padding: 24px 12px; background-color: #fdf6ee;">
  <div style="background: #fffaf4; border-radius: 16px; overflow: hidden; border: 1px solid #e8d5c0; box-shadow: 0 4px 24px rgba(92,61,46,0.08);">
    ${body}
  </div>
</body>
</html>`;
}

export async function sendTestEmail(recipientEmail: string): Promise<boolean> {
  return await sendEmail({
    to: recipientEmail,
    subject: 'HealthBridge - Email Template Preview',
    html: emailWrapper(`
      ${emailHeader()}
      <div style="padding: 32px 28px;">
        <h2 style="color: #5c3d2e; margin-top: 0; font-size: 22px; font-weight: 700;">A warm hello from HealthBridge</h2>
        <p style="color: #3d2b1f; line-height: 1.8;">This is a preview of our refreshed email design — warm, earthy, and welcoming. Every email from HealthBridge will now feel like a cozy corner of the internet.</p>
        <div style="background: #f5ebe0; border: 1px solid #e8d5c0; border-left: 4px solid #8b5e3c; border-radius: 10px; padding: 20px; margin: 24px 0;">
          <p style="margin: 0 0 10px 0; font-weight: 700; color: #5c3d2e;">What you'll receive:</p>
          <ul style="margin: 0; padding-left: 20px; color: #3d2b1f;">
            <li style="margin-bottom: 8px;">Newsletter updates and health resources</li>
            <li style="margin-bottom: 8px;">Clinic and appointment notifications</li>
            <li style="margin-bottom: 8px;">Responses to your messages</li>
            <li style="margin-bottom: 8px;">Community updates and events</li>
          </ul>
        </div>
        <div style="margin-top: 28px;">
          <a href="${WEBSITE_URL}" style="display: inline-block; background: #8b5e3c; color: #fdf6ee; padding: 13px 30px; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 15px;">Visit HealthBridge</a>
        </div>
      </div>
      ${emailFooter('This is a test email to preview the new template design.')}
    `)
  });
}

export type EmailTemplate = 'clinic_update' | 'appointment_reminder' | 'welcome' | 'password_reset';

interface EmailParams {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

export interface EmailSubscription {
  userId: string;
  email: string;
  clinicIds: number[];
  topics: string[];
  enabled: boolean;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    const { client, fromEmail } = getResendClient();

    const senderEmail = fromEmail;

    const result = await client.emails.send({
      from: senderEmail,
      to: params.to,
      subject: params.subject,
      text: params.text || '',
      html: params.html || ''
    });
    
    console.log('Email sent successfully:', result);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

export async function sendClinicUpdateNotification(
  email: string, 
  clinicName: string, 
  updateType: string,
  updateDetails: string
): Promise<boolean> {
  return await sendEmail({
    to: email,
    subject: `${clinicName} has been updated`,
    html: emailWrapper(`
      ${emailHeader()}
      <div style="padding: 32px 28px;">
        <p style="color: #3d2b1f;">Hello,</p>
        <p style="color: #3d2b1f;">The clinic <strong>${clinicName}</strong> has been updated.</p>
        <div style="background: #f5ebe0; border: 1px solid #e8d5c0; border-left: 4px solid #8b5e3c; border-radius: 10px; padding: 18px; margin: 20px 0;">
          <p style="margin: 0 0 8px 0; color: #3d2b1f;"><strong>Update type:</strong> ${updateType}</p>
          <p style="margin: 0; color: #3d2b1f;"><strong>Details:</strong> ${updateDetails}</p>
        </div>
        <p style="color: #3d2b1f;">Visit HealthBridge to see the latest information.</p>
        <a href="https://healthbridgeus.com/clinics" style="display: inline-block; background: #8b5e3c; color: #fdf6ee; padding: 12px 26px; text-decoration: none; border-radius: 10px; font-weight: 600; margin-top: 8px;">View Clinic Details</a>
      </div>
      ${emailFooter('You received this email because you subscribed to updates for this clinic. <a href="https://healthbridgeus.com/unsubscribe" style="color: #8b5e3c;">Unsubscribe</a>')}
    `)
  });
}

export async function sendAppointmentReminder(
  email: string,
  clinicName: string,
  appointmentDate: string,
  appointmentTime: string,
  providerName: string
): Promise<boolean> {
  return await sendEmail({
    to: email,
    subject: `Appointment Reminder: ${clinicName}`,
    html: emailWrapper(`
      ${emailHeader()}
      <div style="padding: 32px 28px;">
        <p style="color: #3d2b1f;">Hello,</p>
        <p style="color: #3d2b1f;">This is a friendly reminder about your upcoming appointment:</p>
        <div style="background: #f5ebe0; border: 1px solid #e8d5c0; border-left: 4px solid #8b5e3c; border-radius: 10px; padding: 18px; margin: 20px 0;">
          <p style="margin: 0 0 8px 0; color: #3d2b1f;"><strong>Clinic:</strong> ${clinicName}</p>
          <p style="margin: 0 0 8px 0; color: #3d2b1f;"><strong>Date:</strong> ${appointmentDate}</p>
          <p style="margin: 0 0 8px 0; color: #3d2b1f;"><strong>Time:</strong> ${appointmentTime}</p>
          <p style="margin: 0; color: #3d2b1f;"><strong>Provider:</strong> ${providerName}</p>
        </div>
        <p style="color: #3d2b1f;">If you need to reschedule, please contact the clinic directly.</p>
      </div>
      ${emailFooter('You received this email because you have an upcoming appointment. <a href="https://healthbridgeus.com/settings/notifications" style="color: #8b5e3c;">Manage notifications</a>')}
    `)
  });
}

export async function sendWelcomeEmail(email: string, firstName: string = ''): Promise<boolean> {
  return await sendEmail({
    to: email,
    subject: `Welcome to HealthBridge`,
    html: emailWrapper(`
      ${emailHeader()}
      <div style="padding: 32px 28px;">
        <p style="color: #3d2b1f;">Hello${firstName ? ' ' + firstName : ''},</p>
        <p style="color: #3d2b1f;">Welcome to HealthBridge! We're so glad to have you here.</p>
        <p style="color: #3d2b1f;">We're dedicated to connecting individuals and families with the healthcare resources they need.</p>
        <div style="background: #f5ebe0; border: 1px solid #e8d5c0; border-left: 4px solid #8b5e3c; border-radius: 10px; padding: 20px; margin: 24px 0;">
          <p style="margin: 0 0 10px 0; font-weight: 700; color: #5c3d2e;">Here's what you can do:</p>
          <ul style="margin: 0; padding-left: 20px; color: #3d2b1f;">
            <li style="margin-bottom: 8px;">Find affordable clinics near you</li>
            <li style="margin-bottom: 8px;">Check your eligibility for healthcare programs</li>
            <li style="margin-bottom: 8px;">Schedule appointments</li>
            <li style="margin-bottom: 8px;">Receive updates about healthcare resources</li>
          </ul>
        </div>
        <a href="https://healthbridgeus.com" style="display: inline-block; background: #8b5e3c; color: #fdf6ee; padding: 13px 30px; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 15px;">Get Started</a>
      </div>
      ${emailFooter('You received this email because you joined HealthBridge. <a href="https://healthbridgeus.com/settings/notifications" style="color: #8b5e3c;">Manage notifications</a>')}
    `)
  });
}

export async function sendContactFormNotification(
  recipientEmail: string,
  submission: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }
): Promise<boolean> {
  return await sendEmail({
    to: recipientEmail,
    subject: `New Contact Form Submission: ${submission.subject}`,
    html: emailWrapper(`
      ${emailHeader()}
      <div style="padding: 32px 28px;">
        <p style="color: #3d2b1f;">Hello Admin,</p>
        <p style="color: #3d2b1f;">A new contact form submission has been received:</p>
        <div style="background: #f5ebe0; border: 1px solid #e8d5c0; border-left: 4px solid #8b5e3c; border-radius: 10px; padding: 18px; margin: 20px 0;">
          <p style="margin: 0 0 8px 0; color: #3d2b1f;"><strong>Name:</strong> ${submission.name}</p>
          <p style="margin: 0 0 8px 0; color: #3d2b1f;"><strong>Email:</strong> ${submission.email}</p>
          <p style="margin: 0 0 12px 0; color: #3d2b1f;"><strong>Subject:</strong> ${submission.subject}</p>
          <hr style="border: none; border-top: 1px solid #e8d5c0; margin: 12px 0;">
          <p style="white-space: pre-line; color: #3d2b1f; margin: 0;">${submission.message}</p>
        </div>
        <p style="color: #3d2b1f;">Log in to the admin dashboard to respond.</p>
        <a href="https://healthbridgeus.com/admin" style="display: inline-block; background: #8b5e3c; color: #fdf6ee; padding: 12px 26px; text-decoration: none; border-radius: 10px; font-weight: 600; margin-top: 8px;">View in Admin Dashboard</a>
      </div>
      ${emailFooter()}
    `)
  });
}

export async function sendContactFormResponse(
  recipientEmail: string,
  originalSubject: string,
  originalMessage: string,
  responseMessage: string
): Promise<boolean> {
  return await sendEmail({
    to: recipientEmail,
    subject: `Re: ${originalSubject}`,
    html: emailWrapper(`
      ${emailHeader()}
      <div style="padding: 32px 28px;">
        <p style="color: #3d2b1f;">Hello,</p>
        <p style="color: #3d2b1f;">Thank you for reaching out to HealthBridge. Here is our response:</p>
        <div style="background: #f5ebe0; border: 1px solid #e8d5c0; border-left: 4px solid #8b5e3c; border-radius: 10px; padding: 18px; margin: 20px 0;">
          <p style="white-space: pre-line; color: #3d2b1f; margin: 0;">${responseMessage}</p>
        </div>
        <hr style="border: none; border-top: 1px solid #e8d5c0; margin: 24px 0;">
        <p style="color: #7a5c47; font-size: 13px; font-weight: 600;">Your original message:</p>
        <div style="background: #fdf6ee; border: 1px solid #e8d5c0; border-radius: 10px; padding: 16px; margin-top: 8px;">
          <p style="color: #7a5c47; font-size: 13px; margin: 0 0 6px 0;"><strong>Subject:</strong> ${originalSubject}</p>
          <p style="white-space: pre-line; color: #7a5c47; font-size: 13px; margin: 0;">${originalMessage}</p>
        </div>
        <p style="color: #3d2b1f; margin-top: 24px;">If you have any further questions, don't hesitate to reach out.</p>
        <p style="color: #3d2b1f;">Warm regards,<br>The HealthBridge Team</p>
      </div>
      ${emailFooter('<a href="https://healthbridgeus.com/contact" style="color: #8b5e3c;">Contact Us</a>')}
    `)
  });
}

export async function sendNewsletterEmail(
  recipientEmail: string,
  title: string,
  content: string,
  subscriberId?: number,
  imageUrl?: string | null
): Promise<boolean> {
  const unsubscribeUrl = subscriberId 
    ? `https://healthbridgeus.com/newsletter/unsubscribe/${subscriberId}`
    : 'https://healthbridgeus.com/newsletter';

  const imageHtml = imageUrl 
    ? `<div style="margin-bottom: 20px;"><img src="https://healthbridgeus.com${imageUrl}" alt="${title}" style="width: 100%; max-width: 560px; height: auto; border-radius: 8px; display: block;" /></div>`
    : '';
    
  return await sendEmail({
    to: recipientEmail,
    subject: `HealthBridge Newsletter: ${title}`,
    html: emailWrapper(`
      ${emailHeader()}
      <div style="padding: 32px 28px;">
        <h2 style="color: #5c3d2e; margin-top: 0; font-size: 22px; font-weight: 700;">${title}</h2>
        ${imageHtml}
        <div style="color: #3d2b1f; line-height: 1.8;">
          ${content}
        </div>
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e8d5c0;">
          <a href="https://healthbridgeus.com" style="display: inline-block; background: #8b5e3c; color: #fdf6ee; padding: 12px 26px; text-decoration: none; border-radius: 10px; font-weight: 600;">Visit HealthBridge</a>
        </div>
      </div>
      ${emailFooter(`You received this email because you subscribed to the HealthBridge newsletter. <a href="${unsubscribeUrl}" style="color: #8b5e3c;">Unsubscribe</a>`)}
    `)
  });
}

export interface NewsletterSendResult {
  sent: number;
  failed: number;
  errors: string[];
}

export async function sendNewsletterToAllSubscribers(
  subscribers: { id: number; email: string }[],
  title: string,
  content: string,
  imageUrl?: string | null
): Promise<NewsletterSendResult> {
  const result: NewsletterSendResult = { sent: 0, failed: 0, errors: [] };
  
  for (const subscriber of subscribers) {
    try {
      const success = await sendNewsletterEmail(subscriber.email, title, content, subscriber.id, imageUrl);
      if (success) {
        result.sent++;
      } else {
        result.failed++;
        result.errors.push(`Failed to send to ${subscriber.email}`);
      }
    } catch (error) {
      result.failed++;
      result.errors.push(`Error sending to ${subscriber.email}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
  
  return result;
}
