import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return {
    apiKey: connectionSettings.settings.api_key, 
    fromEmail: connectionSettings.settings.from_email
  };
}

async function getUncachableResendClient() {
  const { apiKey, fromEmail } = await getCredentials();
  return {
    client: new Resend(apiKey),
    fromEmail: fromEmail
  };
}

const EMAIL_LOGO_URL = 'https://healthbridgeus.com/healthbridge-logo.png';
const INSTAGRAM_URL = 'https://www.instagram.com/health_bridge_us/';
const WEBSITE_URL = 'https://healthbridgeus.com';

function emailHeader(): string {
  return `
    <div style="background: linear-gradient(135deg, #1a75ff 0%, #0056b3 100%); padding: 30px 20px; text-align: center; border-radius: 12px 12px 0 0;">
      <img src="${EMAIL_LOGO_URL}" alt="HealthBridge" style="width: 60px; height: 60px; border-radius: 12px; margin-bottom: 12px; display: block; margin-left: auto; margin-right: auto;" />
      <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">HealthBridge</h1>
      <p style="color: rgba(255,255,255,0.9); margin: 6px 0 0 0; font-size: 14px;">Healthcare Resources for Everyone</p>
    </div>`;
}

function emailFooter(extra?: string): string {
  return `
    <div style="text-align: center; padding: 24px 20px; color: #666; font-size: 12px;">
      ${extra || ''}
      <div style="margin: 16px 0;">
        <a href="${WEBSITE_URL}" style="display: inline-block; margin: 0 8px; padding: 8px 16px; background: rgba(26, 117, 255, 0.08); border: 1px solid rgba(26, 117, 255, 0.15); border-radius: 20px; color: #1a75ff; text-decoration: none; font-size: 13px; font-weight: 500;">&#127760; Website</a>
        <a href="${INSTAGRAM_URL}" style="display: inline-block; margin: 0 8px; padding: 8px 16px; background: rgba(168, 85, 247, 0.08); border: 1px solid rgba(168, 85, 247, 0.15); border-radius: 20px; color: #a855f7; text-decoration: none; font-size: 13px; font-weight: 500;">&#128247; Instagram</a>
      </div>
      <p style="margin-top: 12px; color: #999;">HealthBridge &mdash; Connecting Communities with Healthcare</p>
    </div>`;
}

function emailWrapper(body: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px 10px; background-color: #f0f2f5;">
  <div style="background: rgba(255, 255, 255, 0.7); border-radius: 16px; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.6); box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04);">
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
      <div style="background: rgba(255, 255, 255, 0.85); padding: 30px;">
        <h2 style="color: #1a75ff; margin-top: 0; font-size: 22px;">Welcome to the new HealthBridge emails!</h2>
        <p style="color: #444; line-height: 1.7;">This is a preview of our updated email design. Every email from HealthBridge will now feature our branded header with the logo at the top.</p>
        <div style="background: rgba(26, 117, 255, 0.06); border: 1px solid rgba(26, 117, 255, 0.12); border-radius: 12px; padding: 20px; margin: 20px 0;">
          <p style="margin: 0 0 8px 0; font-weight: 600; color: #1a75ff;">What's included in our emails:</p>
          <ul style="margin: 0; padding-left: 20px; color: #555;">
            <li style="margin-bottom: 6px;">Newsletter updates and health resources</li>
            <li style="margin-bottom: 6px;">Clinic and appointment notifications</li>
            <li style="margin-bottom: 6px;">Contact form responses</li>
            <li style="margin-bottom: 6px;">Community updates and events</li>
          </ul>
        </div>
        <p style="color: #444; line-height: 1.7;">All emails now have a consistent, modern design with easy access to our website and social media.</p>
        <div style="margin-top: 24px;">
          <a href="${WEBSITE_URL}" style="display: inline-block; background: linear-gradient(135deg, #1a75ff, #0056b3); color: white; padding: 12px 28px; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 15px; box-shadow: 0 4px 12px rgba(26, 117, 255, 0.3);">Visit HealthBridge</a>
        </div>
      </div>
      ${emailFooter('<p style="color: #888;">This is a test email to preview the new template design.</p>')}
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
    const { client, fromEmail } = await getUncachableResendClient();
    
    const senderEmail = fromEmail || 'noreply@healthbridgeus.com';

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
      <div style="background: #ffffff; padding: 30px; border-radius: 0 0 12px 12px;">
        <p>Hello,</p>
        <p>The clinic <strong>${clinicName}</strong> has been updated.</p>
        <p><strong>Update type:</strong> ${updateType}</p>
        <p><strong>Details:</strong> ${updateDetails}</p>
        <p>Visit HealthBridge to see the latest information.</p>
        <a href="https://healthbridgeus.com/clinics" style="display: inline-block; background: #1a75ff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 500; margin-top: 10px;">View Clinic Details</a>
      </div>
      ${emailFooter('<p>You received this email because you subscribed to updates for this clinic.</p><p><a href="https://healthbridgeus.com/unsubscribe" style="color: #1a75ff;">Unsubscribe</a></p>')}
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
      <div style="background: #ffffff; padding: 30px; border-radius: 0 0 12px 12px;">
        <p>Hello,</p>
        <p>This is a reminder about your upcoming appointment:</p>
        <div style="background-color: #f8f8f8; padding: 15px; margin: 15px 0; border-left: 4px solid #1a75ff; border-radius: 4px;">
          <p><strong>Clinic:</strong> ${clinicName}</p>
          <p><strong>Date:</strong> ${appointmentDate}</p>
          <p><strong>Time:</strong> ${appointmentTime}</p>
          <p><strong>Provider:</strong> ${providerName}</p>
        </div>
        <p>If you need to reschedule, please contact the clinic directly.</p>
      </div>
      ${emailFooter('<p>You received this email because you have an upcoming appointment.</p><p><a href="https://healthbridgeus.com/settings/notifications" style="color: #1a75ff;">Manage notification settings</a></p>')}
    `)
  });
}

export async function sendWelcomeEmail(email: string, firstName: string = ''): Promise<boolean> {
  return await sendEmail({
    to: email,
    subject: `Welcome to HealthBridge`,
    html: emailWrapper(`
      ${emailHeader()}
      <div style="background: #ffffff; padding: 30px; border-radius: 0 0 12px 12px;">
        <p>Hello${firstName ? ' ' + firstName : ''},</p>
        <p>Welcome to HealthBridge! We're excited to have you join our community.</p>
        <p>HealthBridge is dedicated to connecting low-income individuals and families with accessible healthcare resources.</p>
        <p>Here's what you can do:</p>
        <ul>
          <li>Find affordable clinics near you</li>
          <li>Check your eligibility for healthcare programs</li>
          <li>Schedule appointments</li>
          <li>Receive updates about healthcare resources</li>
        </ul>
        <a href="https://healthbridgeus.com" style="display: inline-block; background: #1a75ff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 500; margin-top: 10px;">Get Started</a>
      </div>
      ${emailFooter('<p>You received this email because you created an account on HealthBridge.</p><p><a href="https://healthbridgeus.com/settings/notifications" style="color: #1a75ff;">Manage notification settings</a></p>')}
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
      <div style="background: #ffffff; padding: 30px; border-radius: 0 0 12px 12px;">
        <p>Hello Admin,</p>
        <p>A new contact form submission has been received:</p>
        <div style="background-color: #f8f8f8; padding: 15px; margin: 15px 0; border-left: 4px solid #1a75ff; border-radius: 4px;">
          <p><strong>Name:</strong> ${submission.name}</p>
          <p><strong>Email:</strong> ${submission.email}</p>
          <p><strong>Subject:</strong> ${submission.subject}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-line;">${submission.message}</p>
        </div>
        <p>Please log in to the admin dashboard to respond to this message.</p>
        <a href="https://healthbridgeus.com/admin" style="display: inline-block; background: #1a75ff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 500; margin-top: 10px;">View in Admin Dashboard</a>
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
      <div style="background: #ffffff; padding: 30px; border-radius: 0 0 12px 12px;">
        <p>Hello,</p>
        <p>Thank you for contacting HealthBridge. Here is our response to your inquiry:</p>
        <div style="background-color: #e8f4fd; padding: 15px; margin: 15px 0; border-left: 4px solid #1a75ff; border-radius: 4px;">
          <p style="white-space: pre-line; margin: 0;">${responseMessage}</p>
        </div>
        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
        <p style="color: #666; font-size: 14px;"><strong>Your original message:</strong></p>
        <div style="background-color: #f8f8f8; padding: 15px; margin: 10px 0; border-left: 4px solid #ccc; border-radius: 4px;">
          <p style="color: #666; font-size: 14px; margin: 0 0 5px 0;"><strong>Subject:</strong> ${originalSubject}</p>
          <p style="white-space: pre-line; color: #666; font-size: 14px; margin: 0;">${originalMessage}</p>
        </div>
        <p style="margin-top: 20px;">If you have any further questions, please don't hesitate to reach out.</p>
        <p>Best regards,<br>The HealthBridge Team</p>
      </div>
      ${emailFooter('<p><a href="https://healthbridgeus.com/contact" style="color: #1a75ff;">Contact Us</a></p>')}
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
      <div style="background: #ffffff; padding: 30px; border-radius: 0 0 12px 12px;">
        <h2 style="color: #1a75ff; margin-top: 0;">${title}</h2>
        ${imageHtml}
        <div style="color: #333; line-height: 1.8;">
          ${content}
        </div>
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
          <a href="https://healthbridgeus.com" style="display: inline-block; background: #1a75ff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 500;">Visit HealthBridge</a>
        </div>
      </div>
      ${emailFooter(`<p>You received this email because you subscribed to the HealthBridge newsletter.</p><p><a href="${unsubscribeUrl}" style="color: #1a75ff;">Unsubscribe</a></p>`)}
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
