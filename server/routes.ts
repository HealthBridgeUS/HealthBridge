import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";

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

  const httpServer = createServer(app);
  return httpServer;
}