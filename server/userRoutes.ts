import { Express } from "express";
import { storage } from "./storage";
import { insertUserSchema, insertEmailSubscriptionSchema, insertAppointmentSchema } from "@shared/schema";
import { sendWelcomeEmail, sendClinicUpdateNotification, sendAppointmentReminder } from "./email";

export function registerUserRoutes(app: Express) {
  // User management routes
  app.get('/api/users/:id', async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      console.error('Error fetching user:', error);
      res.status(500).json({ message: 'Failed to fetch user' });
    }
  });

  app.post('/api/users', async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      
      // Send welcome email to new user
      if (user.email) {
        sendWelcomeEmail(user.email, user.firstName || '')
          .then(success => {
            if (!success) {
              console.warn(`Failed to send welcome email to ${user.email}`);
            }
          })
          .catch(error => {
            console.error('Error sending welcome email:', error);
          });
      }
      
      res.status(201).json(user);
    } catch (error) {
      console.error('Error creating user:', error);
      res.status(400).json({ message: 'Invalid user data' });
    }
  });

  app.patch('/api/users/:id', async (req, res) => {
    try {
      const updateData = req.body;
      const user = await storage.updateUser(req.params.id, updateData);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      console.error('Error updating user:', error);
      res.status(500).json({ message: 'Failed to update user' });
    }
  });

  // Email subscription routes
  app.get('/api/users/:userId/subscriptions', async (req, res) => {
    try {
      const subscriptions = await storage.getEmailSubscriptions(req.params.userId);
      res.json(subscriptions);
    } catch (error) {
      console.error('Error fetching user subscriptions:', error);
      res.status(500).json({ message: 'Failed to fetch subscriptions' });
    }
  });

  app.post('/api/subscriptions', async (req, res) => {
    try {
      const subscriptionData = insertEmailSubscriptionSchema.parse(req.body);
      const subscription = await storage.createEmailSubscription(subscriptionData);
      res.status(201).json(subscription);
    } catch (error) {
      console.error('Error creating subscription:', error);
      res.status(400).json({ message: 'Invalid subscription data' });
    }
  });

  app.patch('/api/subscriptions/:id', async (req, res) => {
    try {
      const updateData = req.body;
      const subscription = await storage.updateEmailSubscription(Number(req.params.id), updateData);
      if (!subscription) {
        return res.status(404).json({ message: 'Subscription not found' });
      }
      res.json(subscription);
    } catch (error) {
      console.error('Error updating subscription:', error);
      res.status(500).json({ message: 'Failed to update subscription' });
    }
  });

  app.delete('/api/subscriptions/:id', async (req, res) => {
    try {
      await storage.deleteEmailSubscription(Number(req.params.id));
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting subscription:', error);
      res.status(500).json({ message: 'Failed to delete subscription' });
    }
  });
}