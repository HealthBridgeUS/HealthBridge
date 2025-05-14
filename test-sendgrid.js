const { MailService } = require('@sendgrid/mail');

// Check if SENDGRID_API_KEY is set
if (!process.env.SENDGRID_API_KEY) {
  console.error("❌ SENDGRID_API_KEY environment variable is not set!");
  console.error("Please make sure the API key is set in your environment variables.");
  process.exit(1);
}

// Set up SendGrid client
const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

// Set up the email data
const fromEmail = 'notifications@healthbridgeus.com';
const testEmail = 'your-actual-email@example.com'; // Please replace with your actual email before running
const msg = {
  to: testEmail,
  from: fromEmail,
  subject: 'SendGrid Test from Health Bridge',
  text: 'This is a test email from Health Bridge to verify that SendGrid is working correctly.',
  html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #4a90e2; padding: 20px; text-align: center;">
        <h1 style="color: white; margin: 0;">Health Bridge</h1>
      </div>
      <div style="padding: 20px; border: 1px solid #e0e0e0; border-top: none;">
        <p>Hello,</p>
        <p>This is a test email sent from Health Bridge to verify that SendGrid is working correctly.</p>
        <p>If you're receiving this email, it means the SendGrid integration is functioning properly!</p>
        <p>You should now receive email notifications when users submit contact forms and when other email-related events occur.</p>
      </div>
    </div>
  `
};

// Send the test email
console.log(`📧 Sending test email to ${testEmail}...`);
mailService.send(msg)
  .then(() => {
    console.log('✅ Test email sent successfully!');
    console.log(`Please check ${testEmail} for the test email.`);
  })
  .catch((error) => {
    console.error('❌ Error sending test email:');
    console.error(error);
    
    if (error.response) {
      console.error('SendGrid API response:');
      console.error(error.response.body);
    }
  });