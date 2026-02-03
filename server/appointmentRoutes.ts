import { Express } from "express";
import { storage } from "./storage";
import { insertAppointmentSchema } from "@shared/schema";
import { sendAppointmentReminder, sendClinicUpdateNotification } from "./email";

export function registerAppointmentRoutes(app: Express) {
  // Appointment routes
  app.get('/api/users/:userId/appointments', async (req, res) => {
    try {
      const appointments = await storage.getAppointments(req.params.userId);
      res.json(appointments);
    } catch (error) {
      console.error('Error fetching user appointments:', error);
      res.status(500).json({ message: 'Failed to fetch appointments' });
    }
  });

  app.get('/api/clinics/:clinicId/appointments', async (req, res) => {
    try {
      const appointments = await storage.getAppointmentsByClinic(Number(req.params.clinicId));
      res.json(appointments);
    } catch (error) {
      console.error('Error fetching clinic appointments:', error);
      res.status(500).json({ message: 'Failed to fetch appointments' });
    }
  });

  app.get('/api/appointments/:id', async (req, res) => {
    try {
      const appointment = await storage.getAppointmentById(Number(req.params.id));
      if (!appointment) {
        return res.status(404).json({ message: 'Appointment not found' });
      }
      res.json(appointment);
    } catch (error) {
      console.error('Error fetching appointment:', error);
      res.status(500).json({ message: 'Failed to fetch appointment' });
    }
  });

  app.post('/api/appointments', async (req, res) => {
    try {
      const appointmentData = insertAppointmentSchema.parse(req.body);
      const appointment = await storage.createAppointment(appointmentData);
      
      // Get clinic and user info for the email
      const clinic = await storage.getClinicById(appointment.clinicId);
      const user = await storage.getUser(appointment.userId);
      
      // Send appointment confirmation email
      if (user?.email && clinic) {
        const appointmentDate = new Date(appointment.appointmentDate);
        const dateStr = appointmentDate.toLocaleDateString();
        const timeStr = appointmentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        sendAppointmentReminder(
          user.email,
          clinic.name,
          dateStr,
          timeStr,
          appointment.providerName || 'Not specified'
        ).catch(error => {
          console.error('Error sending appointment confirmation:', error);
        });
      }
      
      res.status(201).json(appointment);
    } catch (error) {
      console.error('Error creating appointment:', error);
      res.status(400).json({ message: 'Invalid appointment data' });
    }
  });

  app.patch('/api/appointments/:id', async (req, res) => {
    try {
      const updateData = req.body;
      const appointment = await storage.updateAppointment(Number(req.params.id), updateData);
      if (!appointment) {
        return res.status(404).json({ message: 'Appointment not found' });
      }
      res.json(appointment);
    } catch (error) {
      console.error('Error updating appointment:', error);
      res.status(500).json({ message: 'Failed to update appointment' });
    }
  });

  app.post('/api/appointments/:id/cancel', async (req, res) => {
    try {
      const appointment = await storage.cancelAppointment(Number(req.params.id));
      if (!appointment) {
        return res.status(404).json({ message: 'Appointment not found' });
      }
      res.json(appointment);
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      res.status(500).json({ message: 'Failed to cancel appointment' });
    }
  });

  app.get('/api/appointments/upcoming', async (req, res) => {
    try {
      const appointments = await storage.getUpcomingAppointments();
      res.json(appointments);
    } catch (error) {
      console.error('Error fetching upcoming appointments:', error);
      res.status(500).json({ message: 'Failed to fetch upcoming appointments' });
    }
  });

  // Notification routes for clinic updates
  app.post('/api/clinics/:id/notify-subscribers', async (req, res) => {
    try {
      const { updateType, updateDetails } = req.body;
      if (!updateType || !updateDetails) {
        return res.status(400).json({ message: 'updateType and updateDetails are required' });
      }
      
      const clinicId = Number(req.params.id);
      const clinic = await storage.getClinicById(clinicId);
      if (!clinic) {
        return res.status(404).json({ message: 'Clinic not found' });
      }
      
      const subscribers = await storage.getSubscribedUsersByClinic(clinicId);
      
      if (subscribers.length === 0) {
        return res.json({ message: 'No subscribers to notify', count: 0 });
      }
      
      // Send notifications to all subscribers
      const emailPromises = subscribers.map(subscriber => {
        return sendClinicUpdateNotification(
          subscriber.email,
          clinic.name,
          updateType,
          updateDetails
        );
      });
      
      await Promise.all(emailPromises);
      
      res.json({ 
        message: `Notification sent to ${subscribers.length} subscribers`,
        count: subscribers.length
      });
    } catch (error) {
      console.error('Error sending notification to subscribers:', error);
      res.status(500).json({ message: 'Failed to send notifications' });
    }
  });
}