import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  console.warn("SENDGRID_API_KEY environment variable not set! Email functionality will not work.");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY || '');

export type EmailTemplate = 'clinic_update' | 'appointment_reminder' | 'welcome' | 'password_reset';

interface EmailParams {
  to: string;
  subject: string;
  templateId?: string;
  dynamicTemplateData?: Record<string, any>;
  text?: string;
  html?: string;
}

export const TEMPLATES: Record<EmailTemplate, string> = {
  clinic_update: 'd-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // Replace with actual template IDs
  appointment_reminder: 'd-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  welcome: 'd-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  password_reset: 'd-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'
};

export interface EmailSubscription {
  userId: string;
  email: string;
  clinicIds: number[];
  topics: string[];
  enabled: boolean;
}

/**
 * Send an email using SendGrid
 */
export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    if (!process.env.SENDGRID_API_KEY) {
      console.error('Cannot send email: SendGrid API key not set');
      return false;
    }

    const fromEmail = 'support@healthbridgeus.com'; // Using a verified sender from healthbridgeus.com domain

    const emailData: any = {
      to: params.to,
      from: fromEmail,
      subject: params.subject
    };
    
    if (params.templateId) {
      emailData.templateId = params.templateId;
      if (params.dynamicTemplateData) {
        emailData.dynamicTemplateData = params.dynamicTemplateData;
      }
    } else {
      emailData.text = params.text || '';
      emailData.html = params.html || '';
    }
    
    await mailService.send(emailData);
    
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

/**
 * Send a notification about clinic updates
 */
export async function sendClinicUpdateNotification(
  email: string, 
  clinicName: string, 
  updateType: string,
  updateDetails: string
): Promise<boolean> {
  return await sendEmail({
    to: email,
    subject: `${clinicName} has been updated`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #4a90e2; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">Health Bridge</h1>
        </div>
        <div style="padding: 20px; border: 1px solid #e0e0e0; border-top: none;">
          <p>Hello,</p>
          <p>The clinic <strong>${clinicName}</strong> has been updated.</p>
          <p><strong>Update type:</strong> ${updateType}</p>
          <p><strong>Details:</strong> ${updateDetails}</p>
          <p>Visit Health Bridge to see the latest information.</p>
          <a href="https://healthbridgeus.com/clinics" style="background-color: #4a90e2; color: white; padding: 10px 15px; text-decoration: none; border-radius: 4px; display: inline-block; margin-top: 10px;">View Clinic Details</a>
          <p style="font-size: 12px; color: #777; margin-top: 30px;">
            You received this email because you subscribed to updates for this clinic.
            <br>
            <a href="https://healthbridgeus.com/unsubscribe" style="color: #777;">Unsubscribe</a> from these notifications.
          </p>
        </div>
      </div>
    `
  });
}

/**
 * Send an appointment reminder
 */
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
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #4a90e2; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">Health Bridge</h1>
        </div>
        <div style="padding: 20px; border: 1px solid #e0e0e0; border-top: none;">
          <p>Hello,</p>
          <p>This is a reminder about your upcoming appointment:</p>
          <div style="background-color: #f8f8f8; padding: 15px; margin: 15px 0; border-left: 4px solid #4a90e2;">
            <p><strong>Clinic:</strong> ${clinicName}</p>
            <p><strong>Date:</strong> ${appointmentDate}</p>
            <p><strong>Time:</strong> ${appointmentTime}</p>
            <p><strong>Provider:</strong> ${providerName}</p>
          </div>
          <p>If you need to reschedule, please contact the clinic directly.</p>
          <p style="font-size: 12px; color: #777; margin-top: 30px;">
            You received this email because you have an upcoming appointment.
            <br>
            <a href="https://healthbridgeus.com/settings/notifications" style="color: #777;">Manage notification settings</a>
          </p>
        </div>
      </div>
    `
  });
}

/**
 * Send welcome email to new users
 */
export async function sendWelcomeEmail(email: string, firstName: string = ''): Promise<boolean> {
  return await sendEmail({
    to: email,
    subject: `Welcome to Health Bridge`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #4a90e2; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">Health Bridge</h1>
        </div>
        <div style="padding: 20px; border: 1px solid #e0e0e0; border-top: none;">
          <p>Hello${firstName ? ' ' + firstName : ''},</p>
          <p>Welcome to Health Bridge! We're excited to have you join our community.</p>
          <p>Health Bridge is dedicated to connecting low-income individuals and families with accessible healthcare resources.</p>
          <p>Here's what you can do with your new account:</p>
          <ul>
            <li>Find affordable clinics near you</li>
            <li>Check your eligibility for healthcare programs</li>
            <li>Schedule appointments</li>
            <li>Receive updates about healthcare resources</li>
          </ul>
          <a href="https://healthbridgeus.com/get-started" style="background-color: #4a90e2; color: white; padding: 10px 15px; text-decoration: none; border-radius: 4px; display: inline-block; margin-top: 10px;">Get Started</a>
          <p style="font-size: 12px; color: #777; margin-top: 30px;">
            You received this email because you created an account on Health Bridge.
            <br>
            <a href="https://healthbridgeus.com/settings/notifications" style="color: #777;">Manage notification settings</a>
          </p>
        </div>
      </div>
    `
  });
}

/**
 * Send a notification when a new contact form is submitted
 */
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
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #4a90e2; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">Health Bridge</h1>
        </div>
        <div style="padding: 20px; border: 1px solid #e0e0e0; border-top: none;">
          <p>Hello Admin,</p>
          <p>A new contact form submission has been received:</p>
          <div style="background-color: #f8f8f8; padding: 15px; margin: 15px 0; border-left: 4px solid #4a90e2;">
            <p><strong>Name:</strong> ${submission.name}</p>
            <p><strong>Email:</strong> ${submission.email}</p>
            <p><strong>Subject:</strong> ${submission.subject}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-line;">${submission.message}</p>
          </div>
          <p>Please log in to the admin dashboard to respond to this message.</p>
          <a href="https://healthbridgeus.com/admin/contact" style="background-color: #4a90e2; color: white; padding: 10px 15px; text-decoration: none; border-radius: 4px; display: inline-block; margin-top: 10px;">View in Admin Dashboard</a>
        </div>
      </div>
    `
  });
}