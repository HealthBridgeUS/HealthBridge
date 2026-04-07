import type { Express } from "express";
import { createServer, type Server } from "http";
import { createHash } from "crypto";
import path from "path";
import multer from "multer";
import { storage } from "./storage";
import { db } from "./db";
import {
  clinics as clinicsTable,
  insertClinicSchema, insertContactSubmissionSchema, insertReviewSchema,
  insertClinicChangeSchema, insertPageViewSchema, insertSiteSettingSchema,
  insertNewsletterSubscriptionSchema
} from "@shared/schema";
import { z } from "zod";
import { registerUserRoutes } from "./userRoutes";
import { CLINICS_DATA } from "./clinicsData";
import { sendNewsletterToAllSubscribers, sendTestEmail } from "./email";
import { sendNewsletterPushNotification } from "./pushNotifications";
import { insertDeviceTokenSchema } from "@shared/schema";
import { handleChat, checkRateLimit, validateMessages, getClientIP } from "./chat";

const uploadDir = path.join(process.cwd(), "client", "public", "uploads", "newsletter");
const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const ext = path.extname(file.originalname);
      cb(null, uniqueSuffix + ext);
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    cb(null, allowed.includes(file.mimetype));
  }
});

// Helper function to get client IP and hash it for privacy
function getHashedIP(req: any): string {
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 
             req.headers['x-real-ip'] || 
             req.connection?.remoteAddress || 
             req.socket?.remoteAddress ||
             'unknown';
  // Hash the IP for privacy - salt from env or use a secure default
  const salt = process.env.VISITOR_HASH_SALT || process.env.SESSION_SECRET || 'hb-visitor-tracking';
  return createHash('sha256').update(ip + salt).digest('hex');
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Register routes from separate modules
  registerUserRoutes(app);
  // Removed appointment routes
  
  // Add a middleware to count unique visitors by IP
  app.use((req, res, next) => {
    // Only count GET requests for page loads (not API calls or static assets)
    if (req.method === 'GET' && !req.path.startsWith('/api/') && !req.path.includes('.')) {
      const ipHash = getHashedIP(req);
      storage.checkAndRecordVisitor(ipHash).then(isNewVisitor => {
        if (isNewVisitor) {
          // Increment total_visits only for new unique visitors
          storage.incrementMetric('total_visits').catch(error => {
            console.error('Error incrementing visit count:', error);
          });
        }
      }).catch(error => {
        console.error('Error tracking visitor:', error);
      });
    }
    next();
  });

  app.get('/api/clinics', async (req, res) => {
    try {
      const clinics = await storage.getClinics();
      
      // Apply filters if provided
      let filtered = clinics;
      const { state, type, specialty, insurance, search } = req.query;
      
      if (state && typeof state === 'string') {
        filtered = filtered.filter(c => c.state === state);
      }
      if (type && typeof type === 'string') {
        filtered = filtered.filter(c => c.type.toLowerCase().includes(type.toLowerCase()));
      }
      if (specialty && typeof specialty === 'string') {
        filtered = filtered.filter(c => 
          c.specialties.some(s => s.toLowerCase().includes(specialty.toLowerCase()))
        );
      }
      if (insurance && typeof insurance === 'string') {
        filtered = filtered.filter(c => 
          c.acceptedInsurance.some(i => i.toLowerCase().includes(insurance.toLowerCase()))
        );
      }
      if (search && typeof search === 'string') {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(c => 
          c.name.toLowerCase().includes(searchLower) ||
          c.city.toLowerCase().includes(searchLower) ||
          (c.location as any)?.address?.toLowerCase().includes(searchLower)
        );
      }
      
      res.json(filtered);
    } catch (error) {
      console.error('Error fetching clinics:', error);
      res.status(500).json({ message: 'Failed to fetch clinics' });
    }
  });
  
  // Endpoint to seed clinics from the comprehensive data file
  app.post('/api/clinics/seed', async (req, res) => {
    try {
      // Check for admin password
      const { password } = req.body;
      if (password !== process.env.ADMIN_PASSWORD) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      
      // Clear existing clinics before seeding
      await db.delete().from(clinicsTable);
      console.log('Cleared existing clinics');

      // Seed with comprehensive data
      let seededCount = 0;
      for (const clinicData of CLINICS_DATA) {
        try {
          // Parse the address to extract lat/lng (we'll use placeholder coordinates)
          const addressParts = clinicData.address.split(', ');
          const stateZip = addressParts[addressParts.length - 1];
          
          await storage.createClinic({
            name: clinicData.name,
            type: clinicData.type,
            services: clinicData.services,
            location: {
              lat: 0, // Placeholder - would need geocoding API for real coordinates
              lng: 0,
              address: clinicData.address
            },
            contact: clinicData.phone,
            specialties: clinicData.specialties,
            acceptedInsurance: clinicData.acceptedInsurance,
            state: clinicData.state,
            city: clinicData.city,
            phone: clinicData.phone,
            website: clinicData.website,
            rating: clinicData.rating,
            reviewCount: clinicData.reviewCount,
            hours: clinicData.hours,
            languages: clinicData.languages,
            additionalInfo: clinicData.additionalInfo,
            priceRange: clinicData.priceRange,
          });
          seededCount++;
        } catch (clinicError) {
          console.error(`Error seeding clinic ${clinicData.name}:`, clinicError);
        }
      }
      
      res.json({ message: `Seeded ${seededCount} clinics successfully` });
    } catch (error) {
      console.error('Error seeding clinics:', error);
      res.status(500).json({ message: 'Failed to seed clinics' });
    }
  });
  
  // Get filter options (unique states, types, specialties, insurance)
  app.get('/api/clinics/filters', async (_req, res) => {
    try {
      const clinics = await storage.getClinics();
      
      const states = [...new Set(clinics.map(c => c.state).filter(Boolean))].sort();
      const types = [...new Set(clinics.map(c => c.type).filter(Boolean))].sort();
      const specialties = [...new Set(clinics.flatMap(c => c.specialties))].sort();
      const insurance = [...new Set(clinics.flatMap(c => c.acceptedInsurance))].sort();
      
      res.json({ states, types, specialties, insurance });
    } catch (error) {
      console.error('Error fetching filter options:', error);
      res.status(500).json({ message: 'Failed to fetch filter options' });
    }
  });

  app.post('/api/clinics', async (req, res) => {
    try {
      const clinic = insertClinicSchema.parse(req.body);
      const result = await storage.createClinic(clinic);
      res.status(201).json(result);
    } catch (error) {
      console.error('Error creating clinic:', error);
      res.status(400).json({ message: 'Invalid clinic data' });
    }
  });

  app.patch('/api/clinics/:id', async (req, res) => {
    try {
      const clinicId = Number(req.params.id);
      const updateData = insertClinicSchema.parse(req.body);
      const updatedClinic = await storage.updateClinic(clinicId, updateData);
      if (!updatedClinic) {
        return res.status(404).json({ message: 'Clinic not found' });
      }
      res.json(updatedClinic);
    } catch (error) {
      console.error('Error updating clinic:', error);
      res.status(400).json({ message: 'Invalid clinic data' });
    }
  });

  app.get('/api/clinics/:id', async (req, res) => {
    try {
      const clinic = await storage.getClinicById(Number(req.params.id));
      if (!clinic) {
        return res.status(404).json({ message: 'Clinic not found' });
      }
      res.json(clinic);
    } catch (error) {
      console.error('Error fetching clinic:', error);
      res.status(500).json({ message: 'Failed to fetch clinic' });
    }
  });

  app.get('/api/clinics/specialty/:specialty', async (req, res) => {
    try {
      const clinics = await storage.getClinicsBySpecialty(req.params.specialty);
      res.json(clinics);
    } catch (error) {
      console.error('Error fetching clinics by specialty:', error);
      res.status(500).json({ message: 'Failed to fetch clinics' });
    }
  });

  app.get('/api/reviews/:clinicId', async (req, res) => {
    try {
      const reviews = await storage.getReviewsByClinicId(Number(req.params.clinicId));
      res.json(reviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      res.status(500).json({ message: 'Failed to fetch reviews' });
    }
  });

  app.post('/api/reviews', async (req, res) => {
    try {
      const review = insertReviewSchema.parse(req.body);
      const result = await storage.submitReview(review);
      res.json(result);
    } catch (error) {
      console.error('Error submitting review:', error);
      res.status(400).json({ message: 'Invalid review data' });
    }
  });

  app.get('/api/eligibility-programs', async (_req, res) => {
    try {
      const programs = await storage.getEligibilityPrograms();
      res.json(programs);
    } catch (error) {
      console.error('Error fetching eligibility programs:', error);
      res.status(500).json({ message: 'Failed to fetch eligibility programs' });
    }
  });

  app.post('/api/contact', async (req, res) => {
    try {
      // Check if contact submissions are enabled
      const setting = await storage.getSiteSetting('contact_submissions_enabled');
      
      // If the setting exists and is set to 'false', reject the submission
      if (setting && setting.settingValue === 'false') {
        return res.status(503).json({ 
          message: 'Customer service submissions are temporarily disabled. Please try again later.'
        });
      }
      
      const submission = insertContactSubmissionSchema.parse(req.body);
      const result = await storage.submitContactForm(submission);
      
      // Import the sendContactFormNotification function
      const { sendContactFormNotification } = await import('./email');
      
      // Send email notification to admin
      const adminEmail = 'info@healthbridgeus.com'; // Email that will receive contact form notifications
      
      sendContactFormNotification(adminEmail, {
        name: submission.name,
        email: submission.email,
        subject: submission.subject,
        message: submission.message
      })
      .then(success => {
        if (success) {
          console.log(`Contact form notification sent to ${adminEmail}`);
        } else {
          console.warn(`Failed to send contact form notification to ${adminEmail}`);
        }
      })
      .catch(err => {
        console.error('Error sending contact form notification:', err);
      });
      
      res.json(result);
    } catch (error) {
      console.error('Error submitting contact form:', error);
      res.status(400).json({ message: 'Invalid submission data' });
    }
  });
  
  // Get the count of new contact submissions
  app.get('/api/admin/contact/count', async (req, res) => {
    try {
      const count = await storage.getNewContactSubmissionsCount();
      res.json({ count });
    } catch (error) {
      console.error('Error fetching new contact submissions count:', error);
      res.status(500).json({ message: 'Failed to fetch count' });
    }
  });
  
  // Admin endpoint to get all contact submissions
  app.get('/api/admin/contact', async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error('Error fetching contact submissions:', error);
      res.status(500).json({ message: 'Failed to fetch contact submissions' });
    }
  });
  
  // Get the status of contact submissions
  app.get('/api/admin/contact/submissions-status', async (req, res) => {
    try {
      const setting = await storage.getSiteSetting('contact_submissions_enabled');
      
      // If setting doesn't exist, create it with default value 'true'
      if (!setting) {
        const newSetting = await storage.updateSiteSetting(
          'contact_submissions_enabled',
          'true',
          'system'
        );
        
        return res.json({
          enabled: true,
          setting: newSetting
        });
      }
      
      res.json({
        enabled: setting.settingValue === 'true',
        setting
      });
    } catch (error) {
      console.error('Error fetching contact submissions status:', error);
      res.status(500).json({ message: 'Failed to fetch contact submissions status' });
    }
  });
  
  // Get a specific contact submission
  app.get('/api/admin/contact/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const submission = await storage.getContactSubmissionById(id);
      if (!submission) {
        return res.status(404).json({ message: 'Submission not found' });
      }
      res.json(submission);
    } catch (error) {
      console.error('Error fetching contact submission:', error);
      res.status(500).json({ message: 'Failed to fetch submission' });
    }
  });
  
  // Update the status of a contact submission
  app.patch('/api/admin/contact/:id/status', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { status } = req.body;
      if (!status || !['new', 'read', 'replied', 'archived'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
      }
      const submission = await storage.updateContactSubmissionStatus(id, status);
      if (!submission) {
        return res.status(404).json({ message: 'Submission not found' });
      }
      res.json(submission);
    } catch (error) {
      console.error('Error updating submission status:', error);
      res.status(500).json({ message: 'Failed to update status' });
    }
  });
  
  // Respond to a contact submission
  app.post('/api/admin/contact/:id/respond', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { responseMessage } = req.body;
      if (!responseMessage) {
        return res.status(400).json({ message: 'Response message is required' });
      }
      
      // Get the original submission to get the user's email
      const submissions = await storage.getContactSubmissions();
      const originalSubmission = submissions.find(s => s.id === id);
      
      if (!originalSubmission) {
        return res.status(404).json({ message: 'Submission not found' });
      }
      
      // Send the response email
      const { sendContactFormResponse } = await import('./email');
      const emailSent = await sendContactFormResponse(
        originalSubmission.email,
        originalSubmission.subject,
        originalSubmission.message,
        responseMessage
      );
      
      if (emailSent) {
        console.log(`Response email sent to ${originalSubmission.email}`);
      } else {
        console.error(`Failed to send response email to ${originalSubmission.email}`);
      }
      
      // Update the submission status
      const submission = await storage.respondToContactSubmission(id, responseMessage);
      if (!submission) {
        return res.status(404).json({ message: 'Submission not found' });
      }
      res.json({ ...submission, emailSent });
    } catch (error) {
      console.error('Error responding to submission:', error);
      res.status(500).json({ message: 'Failed to respond to submission' });
    }
  });
  
  // Admin endpoint to delete a contact submission
  app.delete('/api/admin/contact/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteContactSubmission(id);
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting contact submission:', error);
      res.status(500).json({ message: 'Failed to delete contact submission' });
    }
  });
  
  // Toggle contact submissions on/off
  app.post('/api/admin/contact/toggle-submissions', async (req, res) => {
    try {
      const { enabled, updatedBy } = req.body;
      
      if (typeof enabled !== 'boolean' || !updatedBy) {
        return res.status(400).json({ 
          message: 'Invalid request. Required parameters: enabled (boolean), updatedBy (string)' 
        });
      }
      
      // Update the site setting
      const setting = await storage.updateSiteSetting(
        'contact_submissions_enabled', 
        enabled.toString(),
        updatedBy
      );
      
      res.json({ 
        success: true,
        message: `Contact submissions ${enabled ? 'enabled' : 'disabled'} successfully`,
        setting
      });
    } catch (error) {
      console.error('Error toggling contact submissions:', error);
      res.status(500).json({ message: 'Failed to toggle contact submissions' });
    }
  });
  
  // Get contact submissions status
  app.get('/api/admin/contact/submissions-status', async (req, res) => {
    try {
      const setting = await storage.getSiteSetting('contact_submissions_enabled');
      
      // If setting doesn't exist, create it with default value 'true'
      if (!setting) {
        const newSetting = await storage.updateSiteSetting(
          'contact_submissions_enabled',
          'true',
          'system'
        );
        
        return res.json({
          enabled: true,
          setting: newSetting
        });
      }
      
      res.json({
        enabled: setting.settingValue === 'true',
        setting
      });
    } catch (error) {
      console.error('Error fetching contact submissions status:', error);
      res.status(500).json({ message: 'Failed to fetch contact submissions status' });
    }
  });
  
  // Initialize contact submissions settings if needed
  app.post('/api/admin/contact/initialize-settings', async (req, res) => {
    try {
      const newSetting = await storage.updateSiteSetting(
        'contact_submissions_enabled',
        'true',
        'admin'
      );
      
      res.json({
        success: true,
        enabled: true,
        setting: newSetting
      });
    } catch (error) {
      console.error('Error initializing contact settings:', error);
      res.status(500).json({ message: 'Failed to initialize contact settings' });
    }
  });
  
  // Donation tracking routes
  app.post('/api/donations/track', async (req, res) => {
    try {
      const donation = await storage.logDonation({
        fullName: req.body.fullName,
        email: req.body.email,
        amount: req.body.amount,
        message: req.body.message || null,
        status: req.body.status || 'attempted'
      });
      
      res.json({ success: true, donation });
    } catch (error) {
      console.error('Error tracking donation:', error);
      res.status(500).json({ error: 'Failed to log donation' });
    }
  });

  // Get all donations (admin only)
  // Track donation attempt from donation form
  app.post('/api/donations/track', async (req, res) => {
    try {
      const donation = await storage.logDonation(req.body);
      res.status(201).json(donation);
    } catch (error) {
      console.error('Error logging donation attempt:', error);
      res.status(500).json({ error: 'Failed to log donation' });
    }
  });

  // Get all donations (admin only)
  app.get('/api/admin/donations', async (req, res) => {
    try {
      // Check if request has admin password
      const password = req.query.password;
      if (password !== 'Healthbridge2025') {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      
      const donations = await storage.getDonations();
      res.json(donations);
    } catch (error) {
      console.error('Error getting donations:', error);
      res.status(500).json({ error: 'Failed to get donations' });
    }
  });

  // Update donation status (admin only)
  app.patch('/api/admin/donations/:id/status', async (req, res) => {
    try {
      // Check if request has admin password
      const password = req.body.password;
      if (password !== 'Healthbridge2025') {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      
      const { id } = req.params;
      const { status } = req.body;
      
      if (!status) {
        return res.status(400).json({ error: 'Status is required' });
      }
      
      const donation = await storage.updateDonationStatus(parseInt(id), status);
      
      if (!donation) {
        return res.status(404).json({ error: 'Donation not found' });
      }
      
      res.json(donation);
    } catch (error) {
      console.error('Error updating donation status:', error);
      res.status(500).json({ error: 'Failed to update donation status' });
    }
  });

  app.get('/api/notifications', async (req, res) => {
    try {
      const clinicId = req.query.clinicId ? Number(req.query.clinicId) : undefined;
      const notifications = await storage.getNotifications(clinicId);
      res.json(notifications);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      res.status(500).json({ message: 'Failed to fetch notifications' });
    }
  });

  app.post('/api/notifications/:id/read', async (req, res) => {
    try {
      await storage.markNotificationAsRead(Number(req.params.id));
      res.status(200).json({ message: 'Notification marked as read' });
    } catch (error) {
      console.error('Error marking notification as read:', error);
      res.status(500).json({ message: 'Failed to mark notification as read' });
    }
  });

  // Newsletter routes
  app.get("/api/newsletter", async (req, res) => {
    try {
      const posts = await storage.getNewsletterPosts(true); // Only published posts
      res.json(posts);
    } catch (error) {
      console.error("Error fetching newsletter posts:", error);
      res.status(500).json({ message: "Failed to fetch newsletter posts" });
    }
  });

  app.get("/api/newsletter/count", async (req, res) => {
    try {
      const count = await storage.getUnreadNewsletterCount();
      res.json({ count });
    } catch (error) {
      console.error("Error fetching newsletter count:", error);
      res.status(500).json({ message: "Failed to fetch newsletter count" });
    }
  });

  app.post("/api/admin/send-test-email", async (req, res) => {
    try {
      const { password, email } = req.body;
      if (password !== 'Healthbridge2025') {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      if (!email) {
        return res.status(400).json({ message: 'Email is required' });
      }
      const success = await sendTestEmail(email);
      if (success) {
        res.json({ message: `Test email sent to ${email}` });
      } else {
        res.status(500).json({ message: 'Failed to send test email' });
      }
    } catch (error) {
      console.error('Error sending test email:', error);
      res.status(500).json({ message: 'Failed to send test email' });
    }
  });

  app.post("/api/admin/newsletter/upload-image", upload.single('image'), (req, res) => {
    try {
      const password = req.body.password;
      if (password !== 'Healthbridge2025') {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      if (!req.file) {
        return res.status(400).json({ message: "No image file uploaded" });
      }
      const imageUrl = `/uploads/newsletter/${req.file.filename}`;
      res.json({ imageUrl });
    } catch (error) {
      console.error("Error uploading image:", error);
      res.status(500).json({ message: "Failed to upload image" });
    }
  });

  // Admin newsletter routes
  app.get("/api/admin/newsletter", async (req, res) => {
    try {
      const password = req.query.password;
      if (password !== 'Healthbridge2025') {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      const posts = await storage.getNewsletterPosts(false); // All posts
      res.json(posts);
    } catch (error) {
      console.error("Error fetching admin newsletter posts:", error);
      res.status(500).json({ message: "Failed to fetch newsletter posts" });
    }
  });

  app.post("/api/admin/newsletter", async (req, res) => {
    try {
      const password = req.body.password;
      if (password !== 'Healthbridge2025') {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      
      // Create post with isPublished = true so it shows on website immediately
      const postData = {
        ...req.body,
        isPublished: true,
      };
      delete postData.password; // Remove password from the post data
      
      const post = await storage.createNewsletterPost(postData);
      
      // Automatically send emails to all active subscribers
      try {
        const subscribers = await storage.getNewsletterSubscriptions();
        const activeSubscribers = subscribers.filter(s => s.status === 'active');
        
        if (activeSubscribers.length > 0) {
          const emailResult = await sendNewsletterToAllSubscribers(
            activeSubscribers.map(s => ({ id: s.id, email: s.email })),
            post.title,
            post.content,
            post.imageUrl
          );
          console.log(`Newsletter sent to ${emailResult.sent} subscribers, ${emailResult.failed} failed`);
        }
      } catch (emailError) {
        console.error("Error sending newsletter emails:", emailError);
        // Don't fail the whole request if emails fail
      }
      
      // Send push notifications to all registered iOS devices
      try {
        const deviceTokens = await storage.getActiveDeviceTokens();
        if (deviceTokens.length > 0) {
          const pushResult = await sendNewsletterPushNotification(
            deviceTokens,
            post.title,
            post.summary || post.content.substring(0, 100)
          );
          console.log(`Push notifications: ${pushResult.sent} sent, ${pushResult.failed} failed`);
        }
      } catch (pushError) {
        console.error("Error sending push notifications:", pushError);
        // Don't fail the whole request if push notifications fail
      }
      
      res.json(post);
    } catch (error) {
      console.error("Error creating newsletter post:", error);
      res.status(500).json({ message: "Failed to create newsletter post" });
    }
  });

  app.put("/api/admin/newsletter/:id", async (req, res) => {
    try {
      const password = req.body.password;
      if (password !== 'Healthbridge2025') {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      const id = parseInt(req.params.id);
      const updateData = { ...req.body };
      delete updateData.password;
      const post = await storage.updateNewsletterPost(id, updateData);
      if (!post) {
        return res.status(404).json({ message: "Newsletter post not found" });
      }
      res.json(post);
    } catch (error) {
      console.error("Error updating newsletter post:", error);
      res.status(500).json({ message: "Failed to update newsletter post" });
    }
  });

  app.put("/api/admin/newsletter/:id/publish", async (req, res) => {
    try {
      const password = req.body.password;
      if (password !== 'Healthbridge2025') {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      const id = parseInt(req.params.id);
      const post = await storage.publishNewsletterPost(id);
      if (!post) {
        return res.status(404).json({ message: "Newsletter post not found" });
      }
      res.json(post);
    } catch (error) {
      console.error("Error publishing newsletter post:", error);
      res.status(500).json({ message: "Failed to publish newsletter post" });
    }
  });

  app.delete("/api/admin/newsletter/:id", async (req, res) => {
    try {
      const password = req.body.password;
      if (password !== 'Healthbridge2025') {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      const id = parseInt(req.params.id);
      await storage.deleteNewsletterPost(id);
      res.json({ message: "Newsletter post deleted successfully" });
    } catch (error) {
      console.error("Error deleting newsletter post:", error);
      res.status(500).json({ message: "Failed to delete newsletter post" });
    }
  });

  // Newsletter subscription routes (user-facing)
  app.post('/api/newsletter/subscribe', async (req, res) => {
    try {
      const subscription = insertNewsletterSubscriptionSchema.parse(req.body);
      const result = await storage.subscribeToNewsletter(subscription);
      res.json(result);
    } catch (error) {
      console.error('Error subscribing to newsletter:', error);
      res.status(400).json({ message: 'Invalid subscription data' });
    }
  });

  // Get count of active newsletter subscribers (for admin badge)
  app.get('/api/admin/newsletter/subscribers/count', async (req, res) => {
    try {
      const count = await storage.getActiveSubscriptionsCount();
      res.json({ count });
    } catch (error) {
      console.error('Error fetching active subscribers count:', error);
      res.status(500).json({ message: 'Failed to fetch count' });
    }
  });

  // Get all newsletter subscribers (admin)
  app.get('/api/admin/newsletter/subscribers', async (req, res) => {
    try {
      const subscribers = await storage.getNewsletterSubscriptions();
      res.json(subscribers);
    } catch (error) {
      console.error('Error fetching newsletter subscribers:', error);
      res.status(500).json({ message: 'Failed to fetch subscribers' });
    }
  });

  // Get a specific newsletter subscriber (admin)
  app.get('/api/admin/newsletter/subscribers/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const subscriber = await storage.getNewsletterSubscriptionById(id);
      if (!subscriber) {
        return res.status(404).json({ message: 'Subscriber not found' });
      }
      res.json(subscriber);
    } catch (error) {
      console.error('Error fetching newsletter subscriber:', error);
      res.status(500).json({ message: 'Failed to fetch subscriber' });
    }
  });

  // Update newsletter subscriber status (admin)
  app.patch('/api/admin/newsletter/subscribers/:id/status', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { status } = req.body;
      if (!status || !['active', 'unsubscribed', 'bounced'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
      }
      const subscriber = await storage.updateNewsletterSubscriptionStatus(id, status);
      if (!subscriber) {
        return res.status(404).json({ message: 'Subscriber not found' });
      }
      res.json(subscriber);
    } catch (error) {
      console.error('Error updating subscriber status:', error);
      res.status(500).json({ message: 'Failed to update status' });
    }
  });

  // Unsubscribe from newsletter (user or admin)
  app.post('/api/newsletter/unsubscribe/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const subscriber = await storage.unsubscribeFromNewsletter(id);
      if (!subscriber) {
        return res.status(404).json({ message: 'Subscriber not found' });
      }
      res.json(subscriber);
    } catch (error) {
      console.error('Error unsubscribing from newsletter:', error);
      res.status(500).json({ message: 'Failed to unsubscribe' });
    }
  });

  // Delete newsletter subscriber (admin)
  app.delete('/api/admin/newsletter/subscribers/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteNewsletterSubscription(id);
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting newsletter subscriber:', error);
      res.status(500).json({ message: 'Failed to delete subscriber' });
    }
  });

  // Send newsletter to all active subscribers (admin)
  app.post('/api/admin/newsletter/:id/send', async (req, res) => {
    try {
      // Validate admin password (consistent with other newsletter admin routes)
      const { password } = req.body;
      if (password !== 'Healthbridge2025') {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      
      const postId = Number(req.params.id);
      
      // Get the newsletter post
      const posts = await storage.getNewsletterPosts();
      const post = posts.find(p => p.id === postId);
      
      if (!post) {
        return res.status(404).json({ message: 'Newsletter post not found' });
      }
      
      // Only allow sending published posts
      if (!post.isPublished) {
        return res.status(400).json({ message: 'Cannot send unpublished newsletter posts' });
      }
      
      // Get all active subscribers
      const subscribers = await storage.getNewsletterSubscriptions();
      const activeSubscribers = subscribers.filter(s => s.status === 'active');
      
      if (activeSubscribers.length === 0) {
        return res.json({ sent: 0, failed: 0, message: 'No active subscribers to send to' });
      }
      
      const result = await sendNewsletterToAllSubscribers(
        activeSubscribers.map(s => ({ id: s.id, email: s.email })),
        post.title,
        post.content,
        post.imageUrl
      );
      
      res.json({
        sent: result.sent,
        failed: result.failed,
        totalSubscribers: activeSubscribers.length,
        message: `Newsletter sent to ${result.sent} subscribers${result.failed > 0 ? `, ${result.failed} failed` : ''}`
      });
    } catch (error) {
      console.error('Error sending newsletter:', error);
      res.status(500).json({ message: 'Failed to send newsletter' });
    }
  });

  // Device token registration for iOS push notifications
  app.post('/api/device-tokens', async (req, res) => {
    try {
      const { deviceToken, platform } = req.body;
      
      if (!deviceToken) {
        return res.status(400).json({ message: 'Device token is required' });
      }
      
      const token = await storage.registerDeviceToken({
        deviceToken,
        platform: platform || 'ios',
        isActive: true,
      });
      
      console.log('Device token registered:', deviceToken.substring(0, 20) + '...');
      res.json({ success: true, id: token.id });
    } catch (error) {
      console.error('Error registering device token:', error);
      res.status(500).json({ message: 'Failed to register device token' });
    }
  });

  // Deactivate device token (for logout or app uninstall)
  app.delete('/api/device-tokens/:token', async (req, res) => {
    try {
      const { token } = req.params;
      await storage.deactivateDeviceToken(token);
      res.json({ success: true });
    } catch (error) {
      console.error('Error deactivating device token:', error);
      res.status(500).json({ message: 'Failed to deactivate device token' });
    }
  });

  // New routes for handling clinic changes
  app.post('/api/clinic-changes', async (req, res) => {
    try {
      const change = insertClinicChangeSchema.parse(req.body);
      const result = await storage.submitClinicChange(change);
      res.status(201).json(result);
    } catch (error) {
      console.error('Error submitting clinic change:', error);
      res.status(400).json({ message: 'Invalid change data' });
    }
  });

  app.get('/api/clinic-changes', async (req, res) => {
    try {
      const status = req.query.status as string | undefined;
      const clinicId = req.query.clinicId ? Number(req.query.clinicId) : undefined;

      // First get all changes with the given status
      let changes = await storage.getClinicChanges(status);

      // Then filter by clinicId if provided
      if (clinicId) {
        changes = changes.filter(change => change.clinicId === clinicId);
      }

      res.json(changes);
    } catch (error) {
      console.error('Error fetching clinic changes:', error);
      res.status(500).json({ message: 'Failed to fetch clinic changes' });
    }
  });

  app.get('/api/clinic-changes/:id', async (req, res) => {
    try {
      const change = await storage.getClinicChangeById(Number(req.params.id));
      if (!change) {
        return res.status(404).json({ message: 'Clinic change not found' });
      }
      res.json(change);
    } catch (error) {
      console.error('Error fetching clinic change:', error);
      res.status(500).json({ message: 'Failed to fetch clinic change' });
    }
  });

  const reviewSchema = z.object({
    reviewedBy: z.string().min(1, "Reviewer name is required"),
    notes: z.string().optional()
  });

  app.post('/api/clinic-changes/:id/approve', async (req, res) => {
    try {
      const { reviewedBy, notes } = reviewSchema.parse(req.body);
      await storage.reviewClinicChange(Number(req.params.id), true, reviewedBy, notes);
      res.json({ message: 'Change approved and applied successfully' });
    } catch (error) {
      console.error('Error approving clinic change:', error);
      res.status(500).json({ message: 'Failed to approve clinic change' });
    }
  });

  app.post('/api/clinic-changes/:id/reject', async (req, res) => {
    try {
      const { reviewedBy, notes } = reviewSchema.parse(req.body);
      await storage.reviewClinicChange(Number(req.params.id), false, reviewedBy, notes);
      res.json({ message: 'Change rejected successfully' });
    } catch (error) {
      console.error('Error rejecting clinic change:', error);
      res.status(500).json({ message: 'Failed to reject clinic change' });
    }
  });

  // Site metrics routes
  app.get('/api/metrics/:metricName', async (req, res) => {
    try {
      const metric = await storage.getMetric(req.params.metricName);
      if (!metric) {
        return res.status(404).json({ message: 'Metric not found' });
      }
      res.json(metric);
    } catch (error) {
      console.error('Error fetching metric:', error);
      res.status(500).json({ message: 'Failed to fetch metric' });
    }
  });

  app.post('/api/metrics/:metricName/increment', async (req, res) => {
    try {
      const incrementBy = req.body.incrementBy ? Number(req.body.incrementBy) : 1;
      const updatedMetric = await storage.incrementMetric(req.params.metricName, incrementBy);
      res.json(updatedMetric);
    } catch (error) {
      console.error('Error incrementing metric:', error);
      res.status(500).json({ message: 'Failed to increment metric' });
    }
  });

  // Analytics routes
  app.post('/api/analytics/page-view', async (req, res) => {
    try {
      const pageView = insertPageViewSchema.parse(req.body);
      const result = await storage.logPageView(pageView);
      res.status(201).json(result);
    } catch (error) {
      console.error('Error logging page view:', error);
      res.status(400).json({ message: 'Invalid page view data' });
    }
  });

  app.get('/api/analytics/page-views', async (req, res) => {
    try {
      const limit = req.query.limit ? Number(req.query.limit) : undefined;
      const pageViews = await storage.getPageViews(limit);
      res.json(pageViews);
    } catch (error) {
      console.error('Error fetching page views:', error);
      res.status(500).json({ message: 'Failed to fetch page views' });
    }
  });

  app.get('/api/analytics/top-paths', async (req, res) => {
    try {
      const limit = req.query.limit ? Number(req.query.limit) : undefined;
      const topPaths = await storage.getTopPaths(limit);
      res.json(topPaths);
    } catch (error) {
      console.error('Error fetching top paths:', error);
      res.status(500).json({ message: 'Failed to fetch top paths' });
    }
  });

  app.get('/api/analytics/referrers', async (req, res) => {
    try {
      const limit = req.query.limit ? Number(req.query.limit) : undefined;
      const referrers = await storage.getReferrers(limit);
      res.json(referrers);
    } catch (error) {
      console.error('Error fetching referrers:', error);
      res.status(500).json({ message: 'Failed to fetch referrers' });
    }
  });

  app.get('/api/analytics/browser-stats', async (req, res) => {
    try {
      const browserStats = await storage.getBrowserStats();
      res.json(browserStats);
    } catch (error) {
      console.error('Error fetching browser stats:', error);
      res.status(500).json({ message: 'Failed to fetch browser stats' });
    }
  });

  app.get('/api/analytics/device-stats', async (req, res) => {
    try {
      const deviceStats = await storage.getDeviceStats();
      res.json(deviceStats);
    } catch (error) {
      console.error('Error fetching device stats:', error);
      res.status(500).json({ message: 'Failed to fetch device stats' });
    }
  });

  // Site settings routes
  app.get('/api/settings', async (req, res) => {
    try {
      const settings = await storage.getSiteSettings();
      res.json(settings);
    } catch (error) {
      console.error('Error fetching site settings:', error);
      res.status(500).json({ message: 'Failed to fetch site settings' });
    }
  });

  app.get('/api/settings/:name', async (req, res) => {
    try {
      const setting = await storage.getSiteSetting(req.params.name);
      if (!setting) {
        return res.status(404).json({ message: 'Setting not found' });
      }
      res.json(setting);
    } catch (error) {
      console.error('Error fetching site setting:', error);
      res.status(500).json({ message: 'Failed to fetch site setting' });
    }
  });

  app.put('/api/settings/:name', async (req, res) => {
    try {
      const { value, updatedBy } = req.body;
      if (!value || !updatedBy) {
        return res.status(400).json({ message: 'Value and updatedBy are required' });
      }
      const setting = await storage.updateSiteSetting(req.params.name, value, updatedBy);
      res.json(setting);
    } catch (error) {
      console.error('Error updating site setting:', error);
      res.status(500).json({ message: 'Failed to update site setting' });
    }
  });

  // Clinic locking routes
  app.post('/api/clinics/:id/lock', async (req, res) => {
    try {
      const { lockedBy, reason } = req.body;
      if (!lockedBy) {
        return res.status(400).json({ message: 'lockedBy is required' });
      }
      const clinic = await storage.lockClinic(Number(req.params.id), lockedBy, reason);
      if (!clinic) {
        return res.status(404).json({ message: 'Clinic not found' });
      }
      res.json(clinic);
    } catch (error) {
      console.error('Error locking clinic:', error);
      res.status(500).json({ message: 'Failed to lock clinic' });
    }
  });

  app.post('/api/clinics/:id/unlock', async (req, res) => {
    try {
      const clinic = await storage.unlockClinic(Number(req.params.id));
      if (!clinic) {
        return res.status(404).json({ message: 'Clinic not found' });
      }
      res.json(clinic);
    } catch (error) {
      console.error('Error unlocking clinic:', error);
      res.status(500).json({ message: 'Failed to unlock clinic' });
    }
  });

  app.get('/api/clinics/locked', async (req, res) => {
    try {
      const lockedClinics = await storage.getLockedClinics();
      res.json(lockedClinics);
    } catch (error) {
      console.error('Error fetching locked clinics:', error);
      res.status(500).json({ message: 'Failed to fetch locked clinics' });
    }
  });
  
  // Lock all clinics at once
  app.post('/api/clinics/lock-all', async (req, res) => {
    try {
      const { lockedBy, reason } = req.body;
      
      if (!lockedBy) {
        return res.status(400).json({ message: 'lockedBy is required' });
      }
      
      const results = await storage.lockAllClinics(lockedBy, reason);
      res.json({ 
        message: 'All clinics locked successfully', 
        count: results.length,
        clinics: results
      });
    } catch (error) {
      console.error('Error locking all clinics:', error);
      res.status(500).json({ message: 'Failed to lock all clinics' });
    }
  });

  // Admin endpoint to set visitor count
  app.post('/api/admin/metrics/set-visitors', async (req, res) => {
    try {
      const { password, value } = req.body;
      const adminPassword = process.env.ADMIN_PASSWORD;
      
      if (!adminPassword || password !== adminPassword) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }
      
      if (typeof value !== 'number' || value < 0) {
        res.status(400).json({ success: false, message: 'Invalid value' });
        return;
      }
      
      const result = await storage.setMetric('total_visits', value);
      res.json({ success: true, metric: result });
    } catch (error) {
      console.error('Error setting visitor count:', error);
      res.status(500).json({ success: false, message: 'Failed to set visitor count' });
    }
  });

  // Admin authentication endpoint - password stored in environment variable
  app.post('/api/admin/login', (req, res) => {
    try {
      const { password } = req.body;
      const adminPassword = process.env.ADMIN_PASSWORD;
      
      if (!adminPassword) {
        console.error('ADMIN_PASSWORD environment variable not set');
        res.status(500).json({ success: false, message: 'Server configuration error' });
        return;
      }
      
      if (password === adminPassword) {
        res.json({ success: true });
      } else {
        res.status(401).json({ success: false, message: 'Invalid password' });
      }
    } catch (error) {
      console.error('Error during admin login:', error);
      res.status(500).json({ success: false, message: 'Login failed' });
    }
  });

  app.post('/api/admin/reseed-clinics', async (req, res) => {
    try {
      const { password } = req.body;
      const adminPassword = process.env.ADMIN_PASSWORD;
      
      if (password !== adminPassword) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }

      const existingClinics = await storage.getClinics();
      const existingNames = new Set(existingClinics.map(c => c.name.toLowerCase()));
      
      const newClinics = CLINICS_DATA.filter(c => !existingNames.has(c.name.toLowerCase()));
      console.log(`Found ${newClinics.length} clinics to add (${existingClinics.length} existing)`);

      let addedCount = 0;
      for (const clinicData of newClinics) {
        try {
          await storage.createClinic({
            name: clinicData.name,
            type: clinicData.type,
            services: clinicData.services,
            location: { lat: 0, lng: 0, address: clinicData.address },
            contact: clinicData.phone,
            specialties: clinicData.specialties,
            acceptedInsurance: clinicData.acceptedInsurance,
            state: clinicData.state,
            city: clinicData.city,
            phone: clinicData.phone,
            website: clinicData.website,
            rating: clinicData.rating,
            reviewCount: clinicData.reviewCount,
            hours: clinicData.hours,
            languages: clinicData.languages,
            additionalInfo: clinicData.additionalInfo,
            priceRange: clinicData.priceRange,
            verificationStatus: 'verified',
            lastVerifiedAt: new Date(),
            lastVerifiedBy: 'system'
          });
          addedCount++;
        } catch (err) {
          console.error(`Failed to add clinic ${clinicData.name}:`, err);
        }
      }

      const totalClinics = await storage.getClinics();
      res.json({ 
        success: true, 
        added: addedCount,
        total: totalClinics.length,
        message: `Added ${addedCount} clinics. Total: ${totalClinics.length}` 
      });
    } catch (error) {
      console.error('Error reseeding clinics:', error);
      res.status(500).json({ success: false, message: 'Reseed failed' });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const ip = getClientIP(req);

      const rateCheck = checkRateLimit(ip);
      res.setHeader('X-RateLimit-Remaining', rateCheck.remaining.toString());
      res.setHeader('X-RateLimit-Reset', Math.ceil(rateCheck.resetIn / 1000).toString());

      if (!rateCheck.allowed) {
        return res.status(429).json({
          error: "Rate limit exceeded",
          message: "You've reached the hourly message limit. Please try again later.",
          resetIn: Math.ceil(rateCheck.resetIn / 1000),
        });
      }

      let validatedMessages;
      try {
        validatedMessages = validateMessages(req.body.messages);
      } catch (e) {
        const message = e instanceof Error ? e.message : "Invalid messages";
        return res.status(400).json({ error: message });
      }

      if (validatedMessages.length === 0) {
        return res.status(400).json({ error: "Messages array is required" });
      }

      const lastMessage = validatedMessages[validatedMessages.length - 1];
      if (lastMessage.role !== "user" || !lastMessage.content.trim()) {
        return res.status(400).json({ error: "Last message must be a non-empty user message" });
      }

      const language = typeof req.body.language === "string" ? req.body.language.slice(0, 5) : undefined;
      const result = await handleChat(validatedMessages, language);
      res.json({ response: result.response, clinics: result.clinics, insurance: result.insurance, remaining: rateCheck.remaining });
    } catch (error) {
      console.error("Chat API error:", error);
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  const BASE_URL = "https://healthbridgeus.com";

  function prefixImageUrl(path: string): string {
    return path.startsWith("/") ? BASE_URL + path : path;
  }

  app.get("/api/events", (_req, res) => {
    const upcoming = [
      {
        id: 102,
        title: "NYC Tech Week 2026",
        date: "2026-06-01",
        dateDisplay: "June 1–7, 2026",
        location: "Chinatown, Manhattan, New York City",
        description: "HealthBridge is a tech startup with an AI-powered database that addresses a critical gap in American healthcare: millions of low-income and non-English-speaking families struggle to access care, not because it is unavailable, but because they lack guidance on how to reach it. This event in Chinatown, NYC, will host approximately 50 attendees for a live demonstration of the HealthBridge platform, a formal presentation by the founding team, and an open discussion on building health tech for underserved communities. Refreshments will be provided.",
        images: [] as string[],
        headerImage: prefixImageUrl("/assets/techweek-ny-black.png"),
        badge: "Upcoming",
        hashtag: "#NYCTechWeek",
        coHost: "Youth Civic Service",
        link: "https://partiful.com/e/0LocuRgix8qV58uAv9EU?c=5KUGz0UV",
        linkLabel: "View Event Invite",
      },
    ];

    const previous = [
      {
        id: 101,
        title: "Congressional App Challenge Award Ceremony",
        date: "2026-02-07",
        dateDisplay: null,
        location: "Cold Spring Harbor, NY",
        description: "Join us as we receive our award for winning the Congressional App Challenge! This ceremony celebrates student innovation and the impact of technology in solving real-world problems.",
        images: [prefixImageUrl("/assets/congressional-app-challenge.png")],
        headerImage: null,
        badge: null,
        hashtag: null,
        coHost: null,
        link: null,
        linkLabel: null,
      },
      {
        id: 100,
        title: "Event with United Cultural Association",
        date: "2026-01-19",
        dateDisplay: null,
        location: "United Cultural Association, 829 63 Street Brooklyn, NY | 10:30 AM - 11:30 AM",
        description: "Thank you for joining us for a Q&A session with free gifts and multilingual resources. We connected with healthcare resources and support for underserved communities.",
        images: [prefixImageUrl("/attached_assets/HealthBridge_1767390346733.jpeg")],
        headerImage: null,
        badge: null,
        hashtag: null,
        coHost: null,
        link: null,
        linkLabel: null,
      },
      {
        id: 4,
        title: "Event with United Cultural Association",
        date: "2025-12-08",
        dateDisplay: null,
        location: "United Cultural Association",
        description: "Thank you to the United Cultural Association for having us again for their Holiday celebrations! We were able to meet many great organization leaders to further our endeavour of becoming something everyone can rely on when wanting to locate low-cost clinics.",
        images: [
          prefixImageUrl("/attached_assets/5d4f0dce0d2ba27f39df25a85550bade_1767390808586.jpg"),
          prefixImageUrl("/attached_assets/bf2f99e013e8eae7c014b864bb7a39e0_1767390808586.JPG"),
          prefixImageUrl("/attached_assets/7474b7e74513170beaa96539ff507b82_1767390808586.JPG"),
          prefixImageUrl("/attached_assets/3aba0bc35a344686b22f1146d1b15226_1767390808585.JPG"),
          prefixImageUrl("/attached_assets/6d8c1793171354f6a60e351b6561d365_1767390808586.JPG"),
          prefixImageUrl("/attached_assets/3c0139ea4913c4104d555ad715dce054_1767390808586.JPG"),
          prefixImageUrl("/attached_assets/IMG_2681_1767390808587.jpg"),
          prefixImageUrl("/attached_assets/IMG_2682_1767390808587.jpg"),
        ],
        headerImage: null,
        badge: null,
        hashtag: null,
        coHost: null,
        link: null,
        linkLabel: null,
      },
      {
        id: 3,
        title: "Event with Association of Chinese American Physicians",
        date: "2025-11-15",
        dateDisplay: null,
        location: "Association of Chinese American Physicians; Sheraton LaGuardia East Hotel",
        description: "It was a great pleasure being allowed to host an event at the Association of Chinese American Physicians as we navigate our way into the professional sphere!",
        images: [
          prefixImageUrl("/attached_assets/IMG_1520_1768348155262.png"),
          prefixImageUrl("/attached_assets/IMG_1524_1768348155262.png"),
          prefixImageUrl("/attached_assets/dd150cc642b9a2ac7a7f0e5dbb05922e.JPG_1768348155262.png"),
          prefixImageUrl("/attached_assets/427853ef2299b63411764935cb06dcbe.JPG_1768348155263.png"),
        ],
        headerImage: null,
        badge: null,
        hashtag: null,
        coHost: null,
        link: null,
        linkLabel: null,
      },
      {
        id: 2,
        title: "Event with United Cultural Association",
        date: "2025-10-13",
        dateDisplay: null,
        location: "United Cultural Association",
        description: "HealthBridge hosted an event, which was a huge success! Thank you to the United Cultural Association for welcoming us into their space as we launched the HealthBridge website and shared resources designed to help community members understand insurance options, find affordable clinics, and navigate the healthcare system with confidence! Hope to see you at the next event!",
        images: [
          prefixImageUrl("/attached_assets/325aee86a08b4b794d0fbb3686fd245e_1767390458574.JPG"),
          prefixImageUrl("/attached_assets/752ac39d7cb55b4a562a18eb19204872_1767390458574.JPG"),
        ],
        headerImage: null,
        badge: null,
        hashtag: null,
        coHost: null,
        link: null,
        linkLabel: null,
      },
      {
        id: 1,
        title: "Event with Glow Community Center",
        date: "2025-06-26",
        dateDisplay: null,
        location: "Glow Community Center",
        description: "Our first event with our partners at the Glow Community Center! Thank you to the over 1,000 seniors who attended this event, and allowed us to introduce ourselves as a way for them to navigate healthcare and to find low-cost clinics that suit them. With more upcoming events, we hope our community continues to grow with the mission to make healthcare accessible to everyone, regardless of their financial situation.",
        images: [
          prefixImageUrl("/attached_assets/e4dcafb6a3b647b7a196ed14b3c00a85_1767388884206.JPG"),
          prefixImageUrl("/attached_assets/3eb9275bc97ddda022a1038e581c44cc_1767388884205.JPG"),
          prefixImageUrl("/attached_assets/aef08eb943b57784c0cf54a0949ba9dc_1767388884206.JPG"),
        ],
        headerImage: null,
        badge: null,
        hashtag: null,
        coHost: null,
        link: null,
        linkLabel: null,
      },
    ];

    res.json({ upcoming, previous });
  });

  const httpServer = createServer(app);
  return httpServer;
}