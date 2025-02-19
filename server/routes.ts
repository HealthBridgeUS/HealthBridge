import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertClinicSchema, insertContactSubmissionSchema, insertReviewSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get('/api/clinics', async (_req, res) => {
    try {
      const clinics = await storage.getClinics();
      res.json(clinics);
    } catch (error) {
      console.error('Error fetching clinics:', error);
      res.status(500).json({ message: 'Failed to fetch clinics' });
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
      const submission = insertContactSubmissionSchema.parse(req.body);
      const result = await storage.submitContactForm(submission);
      res.json(result);
    } catch (error) {
      console.error('Error submitting contact form:', error);
      res.status(400).json({ message: 'Invalid submission data' });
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

  const httpServer = createServer(app);
  return httpServer;
}