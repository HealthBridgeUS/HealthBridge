import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get('/api/clinics', async (_req, res) => {
    const clinics = await storage.getClinics();
    res.json(clinics);
  });

  app.get('/api/clinics/:id', async (req, res) => {
    const clinic = await storage.getClinicById(Number(req.params.id));
    if (!clinic) {
      return res.status(404).json({ message: 'Clinic not found' });
    }
    res.json(clinic);
  });

  app.get('/api/clinics/specialty/:specialty', async (req, res) => {
    const clinics = await storage.getClinicsBySpecialty(req.params.specialty);
    res.json(clinics);
  });

  app.get('/api/eligibility-programs', async (_req, res) => {
    const programs = await storage.getEligibilityPrograms();
    res.json(programs);
  });

  app.post('/api/contact', async (req, res) => {
    try {
      const submission = insertContactSubmissionSchema.parse(req.body);
      const result = await storage.submitContactForm(submission);
      res.json(result);
    } catch (error) {
      res.status(400).json({ message: 'Invalid submission data' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
