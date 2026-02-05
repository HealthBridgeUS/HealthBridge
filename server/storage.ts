import { 
  clinics, clinicChanges, eligibilityPrograms, contactSubmissions, reviews, notifications, siteMetrics, pageViews, siteSettings,
  users, emailSubscriptions, appointments, donations, newsletterPosts, newsletterSubscriptions, uniqueVisitors, deviceTokens,
  type Clinic, type ClinicChange, type EligibilityProgram, type ContactSubmission, type Review, type Notification, 
  type InsertClinic, type InsertClinicChange, type InsertEligibilityProgram, type InsertContactSubmission, type InsertReview, type InsertNotification, 
  type SiteMetric, type PageView, type InsertPageView, type SiteSetting, type InsertSiteSetting,
  type User, type InsertUser, type EmailSubscription, type InsertEmailSubscription, type Appointment, type InsertAppointment,
  type Donation, type InsertDonation, type NewsletterPost, type InsertNewsletterPost,
  type NewsletterSubscription, type InsertNewsletterSubscription, type UniqueVisitor,
  type DeviceToken, type InsertDeviceToken
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, count } from "drizzle-orm";
import { mockClinics, mockEligibilityPrograms } from "@shared/mockData";

export interface IStorage {
  // Clinic management
  getClinics(): Promise<Clinic[]>;
  getClinicById(id: number): Promise<Clinic | undefined>;
  getClinicsBySpecialty(specialty: string): Promise<Clinic[]>;
  createClinic(clinic: InsertClinic): Promise<Clinic>;
  updateClinic(id: number, clinic: Partial<InsertClinic>): Promise<Clinic | undefined>;
  lockClinic(id: number, lockedBy: string, reason?: string): Promise<Clinic | undefined>;
  unlockClinic(id: number): Promise<Clinic | undefined>;
  getLockedClinics(): Promise<Clinic[]>;
  lockAllClinics(lockedBy: string, reason?: string): Promise<Clinic[]>;

  // Change management
  submitClinicChange(change: InsertClinicChange): Promise<ClinicChange>;
  getClinicChanges(status?: string): Promise<ClinicChange[]>;
  getClinicChangeById(id: number): Promise<ClinicChange | undefined>;
  reviewClinicChange(id: number, approve: boolean, reviewedBy: string, notes?: string): Promise<void>;
  
  // User management
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;
  
  // Email subscriptions
  getEmailSubscriptions(userId: string): Promise<EmailSubscription[]>;
  createEmailSubscription(subscription: InsertEmailSubscription): Promise<EmailSubscription>;
  updateEmailSubscription(id: number, subscription: Partial<InsertEmailSubscription>): Promise<EmailSubscription | undefined>;
  deleteEmailSubscription(id: number): Promise<void>;
  getSubscribedUsersByClinic(clinicId: number): Promise<{userId: string, email: string}[]>;
  
  // Appointments
  getAppointments(userId: string): Promise<Appointment[]>;
  getAppointmentsByClinic(clinicId: number): Promise<Appointment[]>;
  getAppointmentById(id: number): Promise<Appointment | undefined>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointment(id: number, appointment: Partial<InsertAppointment>): Promise<Appointment | undefined>;
  cancelAppointment(id: number): Promise<Appointment | undefined>;
  getUpcomingAppointments(): Promise<Appointment[]>;

  // Site analytics
  getMetric(metricName: string): Promise<SiteMetric | undefined>;
  setMetric(metricName: string, value: number): Promise<SiteMetric>;
  incrementMetric(metricName: string, incrementBy?: number): Promise<SiteMetric>;
  logPageView(pageView: InsertPageView): Promise<PageView>;
  getPageViews(limit?: number): Promise<PageView[]>;
  getPageViewsByPath(path: string): Promise<PageView[]>;
  getTopPaths(limit?: number): Promise<{path: string, count: number}[]>;
  getReferrers(limit?: number): Promise<{referrer: string, count: number}[]>;
  getBrowserStats(): Promise<{browser: string, count: number}[]>;
  getDeviceStats(): Promise<{deviceType: string, count: number}[]>;
  
  // Site settings
  getSiteSettings(): Promise<SiteSetting[]>;
  getSiteSetting(name: string): Promise<SiteSetting | undefined>;
  updateSiteSetting(name: string, value: string, updatedBy: string): Promise<SiteSetting>;
  
  // Donation tracking
  logDonation(donation: InsertDonation): Promise<Donation>;
  getDonations(): Promise<Donation[]>;
  updateDonationStatus(id: number, status: string): Promise<Donation | undefined>;
  
  // Newsletter management
  createNewsletterPost(post: InsertNewsletterPost): Promise<NewsletterPost>;
  getNewsletterPosts(publishedOnly?: boolean): Promise<NewsletterPost[]>;
  getNewsletterPostById(id: number): Promise<NewsletterPost | undefined>;
  updateNewsletterPost(id: number, post: Partial<InsertNewsletterPost>): Promise<NewsletterPost | undefined>;
  deleteNewsletterPost(id: number): Promise<void>;
  publishNewsletterPost(id: number): Promise<NewsletterPost | undefined>;
  getUnreadNewsletterCount(): Promise<number>;
  
  // Contact management
  submitContactForm(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  getContactSubmissionById(id: number): Promise<ContactSubmission | undefined>;
  updateContactSubmissionStatus(id: number, status: string): Promise<ContactSubmission | undefined>;
  respondToContactSubmission(id: number, responseMessage: string): Promise<ContactSubmission | undefined>;
  getNewContactSubmissionsCount(): Promise<number>;
  deleteContactSubmission(id: number): Promise<void>;
  
  // Newsletter subscriptions
  subscribeToNewsletter(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription>;
  getNewsletterSubscriptions(): Promise<NewsletterSubscription[]>;
  getNewsletterSubscriptionById(id: number): Promise<NewsletterSubscription | undefined>;
  updateNewsletterSubscriptionStatus(id: number, status: string): Promise<NewsletterSubscription | undefined>;
  unsubscribeFromNewsletter(id: number): Promise<NewsletterSubscription | undefined>;
  getActiveSubscriptionsCount(): Promise<number>;
  deleteNewsletterSubscription(id: number): Promise<void>;
  
  // Unique visitors tracking
  checkAndRecordVisitor(ipHash: string): Promise<boolean>;
  getUniqueVisitorCount(): Promise<number>;
  
  // Device tokens for push notifications
  registerDeviceToken(token: InsertDeviceToken): Promise<DeviceToken>;
  getActiveDeviceTokens(): Promise<string[]>;
  deactivateDeviceToken(token: string): Promise<void>;
  
  // Other operations
  getEligibilityPrograms(): Promise<EligibilityProgram[]>;
  getReviewsByClinicId(clinicId: number): Promise<Review[]>;
  submitReview(review: InsertReview): Promise<Review>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  getNotifications(clinicId?: number): Promise<Notification[]>;
  markNotificationAsRead(notificationId: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Donation tracking methods
  async logDonation(donation: InsertDonation): Promise<Donation> {
    const [result] = await db.insert(donations).values(donation).returning();
    return result;
  }

  async getDonations(): Promise<Donation[]> {
    return await db.select().from(donations).orderBy(desc(donations.createdAt));
  }
  
  async updateDonationStatus(id: number, status: string): Promise<Donation | undefined> {
    const [donation] = await db
      .update(donations)
      .set({ status, updatedAt: new Date() })
      .where(eq(donations.id, id))
      .returning();
      
    return donation;
  }
  // User Management Methods
  async getUser(id: string): Promise<User | undefined> {
    try {
      const [user] = await db.select().from(users).where(eq(users.id, id));
      return user;
    } catch (error) {
      console.error("Error fetching user:", error);
      return undefined;
    }
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    try {
      const [user] = await db.select().from(users).where(eq(users.email, email));
      return user;
    } catch (error) {
      console.error("Error fetching user by email:", error);
      return undefined;
    }
  }

  async createUser(user: InsertUser): Promise<User> {
    try {
      const [newUser] = await db.insert(users).values(user).returning();
      return newUser;
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    try {
      const [updatedUser] = await db
        .update(users)
        .set({
          ...updates,
          updatedAt: new Date(),
        })
        .where(eq(users.id, id))
        .returning();
      return updatedUser;
    } catch (error) {
      console.error("Error updating user:", error);
      return undefined;
    }
  }

  // Email Subscription Methods
  async getEmailSubscriptions(userId: string): Promise<EmailSubscription[]> {
    try {
      return await db
        .select()
        .from(emailSubscriptions)
        .where(eq(emailSubscriptions.userId, userId));
    } catch (error) {
      console.error("Error fetching email subscriptions:", error);
      return [];
    }
  }

  async createEmailSubscription(subscription: InsertEmailSubscription): Promise<EmailSubscription> {
    try {
      const [newSubscription] = await db
        .insert(emailSubscriptions)
        .values(subscription)
        .returning();
      return newSubscription;
    } catch (error) {
      console.error("Error creating email subscription:", error);
      throw error;
    }
  }

  async updateEmailSubscription(
    id: number,
    updates: Partial<InsertEmailSubscription>
  ): Promise<EmailSubscription | undefined> {
    try {
      const [updatedSubscription] = await db
        .update(emailSubscriptions)
        .set({
          ...updates,
          updatedAt: new Date(),
        })
        .where(eq(emailSubscriptions.id, id))
        .returning();
      return updatedSubscription;
    } catch (error) {
      console.error("Error updating email subscription:", error);
      return undefined;
    }
  }

  async deleteEmailSubscription(id: number): Promise<void> {
    try {
      await db.delete(emailSubscriptions).where(eq(emailSubscriptions.id, id));
    } catch (error) {
      console.error("Error deleting email subscription:", error);
      throw error;
    }
  }

  async getSubscribedUsersByClinic(clinicId: number): Promise<{ userId: string; email: string }[]> {
    try {
      const result = await db
        .select({
          userId: users.id,
          email: users.email,
        })
        .from(emailSubscriptions)
        .innerJoin(users, eq(emailSubscriptions.userId, users.id))
        .where(
          and(
            eq(emailSubscriptions.subscribedToClinicId, clinicId),
            eq(emailSubscriptions.enabled, true)
          )
        );
      
      return result.filter((item): item is { userId: string; email: string } => 
        item.userId !== null && item.email !== null
      );
    } catch (error) {
      console.error("Error fetching subscribed users by clinic:", error);
      return [];
    }
  }

  // Appointment Methods
  async getAppointments(userId: string): Promise<Appointment[]> {
    try {
      return await db
        .select()
        .from(appointments)
        .where(eq(appointments.userId, userId))
        .orderBy(desc(appointments.appointmentDate));
    } catch (error) {
      console.error("Error fetching appointments:", error);
      return [];
    }
  }

  async getAppointmentsByClinic(clinicId: number): Promise<Appointment[]> {
    try {
      return await db
        .select()
        .from(appointments)
        .where(eq(appointments.clinicId, clinicId))
        .orderBy(desc(appointments.appointmentDate));
    } catch (error) {
      console.error("Error fetching appointments by clinic:", error);
      return [];
    }
  }

  async getAppointmentById(id: number): Promise<Appointment | undefined> {
    try {
      const [appointment] = await db
        .select()
        .from(appointments)
        .where(eq(appointments.id, id));
      return appointment;
    } catch (error) {
      console.error("Error fetching appointment:", error);
      return undefined;
    }
  }

  async createAppointment(appointment: InsertAppointment): Promise<Appointment> {
    try {
      const [newAppointment] = await db
        .insert(appointments)
        .values(appointment)
        .returning();
      return newAppointment;
    } catch (error) {
      console.error("Error creating appointment:", error);
      throw error;
    }
  }

  async updateAppointment(
    id: number,
    updates: Partial<InsertAppointment>
  ): Promise<Appointment | undefined> {
    try {
      const [updatedAppointment] = await db
        .update(appointments)
        .set({
          ...updates,
          updatedAt: new Date(),
        })
        .where(eq(appointments.id, id))
        .returning();
      return updatedAppointment;
    } catch (error) {
      console.error("Error updating appointment:", error);
      return undefined;
    }
  }

  async cancelAppointment(id: number): Promise<Appointment | undefined> {
    try {
      const [cancelledAppointment] = await db
        .update(appointments)
        .set({
          status: "cancelled",
          updatedAt: new Date(),
        })
        .where(eq(appointments.id, id))
        .returning();
      return cancelledAppointment;
    } catch (error) {
      console.error("Error cancelling appointment:", error);
      return undefined;
    }
  }

  async getUpcomingAppointments(): Promise<Appointment[]> {
    try {
      const now = new Date();
      return await db
        .select()
        .from(appointments)
        .where(
          and(
            appointments.appointmentDate > now,
            eq(appointments.status, "scheduled")
          )
        )
        .orderBy(appointments.appointmentDate);
    } catch (error) {
      console.error("Error fetching upcoming appointments:", error);
      return [];
    }
  }
  async getClinics(): Promise<Clinic[]> {
    try {
      return await db.select().from(clinics);
    } catch (error) {
      console.error("Error fetching clinics:", error);
      throw error;
    }
  }

  async createClinic(clinic: InsertClinic): Promise<Clinic> {
    const [result] = await db
      .insert(clinics)
      .values({
        ...clinic,
        verificationStatus: 'pending'
      })
      .returning();

    await this.createNotification({
      clinicId: result.id,
      type: "NEW_CLINIC",
      message: `New clinic "${result.name}" has been added and is pending verification.`,
      isRead: false
    });

    return result;
  }

  async updateClinic(id: number, updates: Partial<InsertClinic>): Promise<Clinic | undefined> {
    try {
      // Check if clinic is locked
      const [clinic] = await db.select().from(clinics).where(eq(clinics.id, id));
      if (clinic?.isLocked) {
        throw new Error(`Cannot update clinic: it is locked by ${clinic.lockedBy}. Reason: ${clinic.lockedReason}`);
      }
      
      const [updatedClinic] = await db
        .update(clinics)
        .set({
          ...updates,
          verificationStatus: 'pending'
        })
        .where(eq(clinics.id, id))
        .returning();

      if (updatedClinic) {
        await this.createNotification({
          clinicId: updatedClinic.id,
          type: "UPDATE",
          message: `Clinic "${updatedClinic.name}" information has been updated and requires verification.`,
          isRead: false
        });
      }

      return updatedClinic;
    } catch (error) {
      console.error("Error updating clinic:", error);
      throw error;
    }
  }
  
  async lockClinic(id: number, lockedBy: string, reason?: string): Promise<Clinic | undefined> {
    try {
      const [updatedClinic] = await db
        .update(clinics)
        .set({
          isLocked: true,
          lockedBy,
          lockedReason: reason || 'Under review',
          lockedAt: new Date()
        })
        .where(eq(clinics.id, id))
        .returning();
      
      // Create a notification about the lock
      await this.createNotification({
        clinicId: id,
        type: "CLINIC_LOCKED",
        message: `Clinic "${updatedClinic.name}" has been locked by ${lockedBy}. Reason: ${reason || 'Under review'}`,
        isRead: false
      });
      
      return updatedClinic;
    } catch (error) {
      console.error(`Error locking clinic with ID ${id}:`, error);
      throw error;
    }
  }

  async unlockClinic(id: number): Promise<Clinic | undefined> {
    try {
      const [updatedClinic] = await db
        .update(clinics)
        .set({
          isLocked: false,
          lockedBy: null,
          lockedReason: null,
          lockedAt: null
        })
        .where(eq(clinics.id, id))
        .returning();
      
      // Create a notification about the unlock
      await this.createNotification({
        clinicId: id,
        type: "CLINIC_UNLOCKED",
        message: `Clinic "${updatedClinic.name}" has been unlocked and is now available for editing.`,
        isRead: false
      });
      
      return updatedClinic;
    } catch (error) {
      console.error(`Error unlocking clinic with ID ${id}:`, error);
      throw error;
    }
  }

  async getLockedClinics(): Promise<Clinic[]> {
    try {
      return await db
        .select()
        .from(clinics)
        .where(eq(clinics.isLocked, true))
        .orderBy(desc(clinics.lockedAt));
    } catch (error) {
      console.error("Error fetching locked clinics:", error);
      return [];
    }
  }
  
  async lockAllClinics(lockedBy: string, reason?: string): Promise<Clinic[]> {
    try {
      const now = new Date();
      return await db
        .update(clinics)
        .set({
          isLocked: true,
          lockedBy,
          lockedReason: reason,
          lockedAt: now
        })
        .where(eq(clinics.isLocked, false))
        .returning();
    } catch (error) {
      console.error("Error locking all clinics:", error);
      return [];
    }
  }

  async getClinicById(id: number): Promise<Clinic | undefined> {
    const [clinic] = await db.select().from(clinics).where(eq(clinics.id, id));
    return clinic;
  }

  async getClinicsBySpecialty(specialty: string): Promise<Clinic[]> {
    const allClinics = await this.getClinics();
    return allClinics.filter(clinic => clinic.specialties.includes(specialty));
  }

  async submitClinicChange(change: InsertClinicChange): Promise<ClinicChange> {
    try {
      const [result] = await db
        .insert(clinicChanges)
        .values(change)
        .returning();

      await this.createNotification({
        clinicId: change.clinicId,
        type: "CHANGE_SUBMITTED",
        message: `New changes have been submitted for verification.`,
        isRead: false
      });

      return result;
    } catch (error) {
      console.error("Error submitting clinic change:", error);
      throw error;
    }
  }

  async getClinicChanges(status?: string): Promise<ClinicChange[]> {
    try {
      let query = db.select().from(clinicChanges);
      if (status) {
        query = query.where(eq(clinicChanges.status, status));
      }
      return await query.orderBy(desc(clinicChanges.submittedAt));
    } catch (error) {
      console.error("Error fetching clinic changes:", error);
      throw error;
    }
  }

  async getClinicChangeById(id: number): Promise<ClinicChange | undefined> {
    try {
      const [change] = await db
        .select()
        .from(clinicChanges)
        .where(eq(clinicChanges.id, id));
      return change;
    } catch (error) {
      console.error("Error fetching clinic change:", error);
      throw error;
    }
  }

  async reviewClinicChange(id: number, approve: boolean, reviewedBy: string, notes?: string): Promise<void> {
    try {
      const change = await this.getClinicChangeById(id);
      if (!change) {
        throw new Error("Clinic change not found");
      }

      await db.transaction(async (tx) => {
        // Update the change status
        await tx
          .update(clinicChanges)
          .set({
            status: approve ? 'approved' : 'rejected',
            reviewedBy,
            reviewedAt: new Date(),
            reviewNotes: notes
          })
          .where(eq(clinicChanges.id, id));

        if (approve) {
          // Apply the change to the clinic
          const updateData = { [change.fieldName]: change.newValue };
          await tx
            .update(clinics)
            .set({
              ...updateData,
              verificationStatus: 'verified',
              lastVerifiedAt: new Date(),
              lastVerifiedBy: reviewedBy
            })
            .where(eq(clinics.id, change.clinicId));
        }

        // Create notification
        await this.createNotification({
          clinicId: change.clinicId,
          type: approve ? "CHANGE_APPROVED" : "CHANGE_REJECTED",
          message: approve
            ? `Changes have been verified and approved.`
            : `Changes have been rejected. See review notes for details.`,
          isRead: false
        });
      });
    } catch (error) {
      console.error("Error reviewing clinic change:", error);
      throw error;
    }
  }

  async getEligibilityPrograms(): Promise<EligibilityProgram[]> {
    return await db.select().from(eligibilityPrograms);
  }

  async submitContactForm(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [result] = await db
      .insert(contactSubmissions)
      .values(submission)
      .returning();
    
    // Create a notification entry for the new contact submission
    try {
      await this.incrementMetric('total_contact_forms');
    } catch (error) {
      console.error('Error incrementing contact form metric:', error);
    }
    
    return result;
  }
  
  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return await db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.submittedAt));
  }
  
  async getContactSubmissionById(id: number): Promise<ContactSubmission | undefined> {
    if (isNaN(id)) {
      return undefined;
    }
    
    const [submission] = await db
      .select()
      .from(contactSubmissions)
      .where(eq(contactSubmissions.id, id));
    return submission;
  }
  
  async updateContactSubmissionStatus(id: number, status: string): Promise<ContactSubmission | undefined> {
    const [submission] = await db
      .update(contactSubmissions)
      .set({ status })
      .where(eq(contactSubmissions.id, id))
      .returning();
    return submission;
  }
  
  async respondToContactSubmission(id: number, responseMessage: string): Promise<ContactSubmission | undefined> {
    const respondedAt = new Date();
    const [submission] = await db
      .update(contactSubmissions)
      .set({ 
        responseMessage, 
        respondedAt, 
        status: 'replied' 
      })
      .where(eq(contactSubmissions.id, id))
      .returning();
    return submission;
  }
  
  async getNewContactSubmissionsCount(): Promise<number> {
    const result = await db
      .select({ count: count() })
      .from(contactSubmissions)
      .where(eq(contactSubmissions.status, 'new'));
    return result[0].count;
  }
  
  async deleteContactSubmission(id: number): Promise<void> {
    await db
      .delete(contactSubmissions)
      .where(eq(contactSubmissions.id, id));
  }

  async getReviewsByClinicId(clinicId: number): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.clinicId, clinicId))
      .orderBy(desc(reviews.createdAt));
  }

  async submitReview(review: InsertReview): Promise<Review> {
    const [result] = await db
      .insert(reviews)
      .values(review)
      .returning();
    return result;
  }

  async createNotification(notification: InsertNotification): Promise<Notification> {
    try {
      const [result] = await db
        .insert(notifications)
        .values(notification)
        .returning();
      return result;
    } catch (error) {
      console.error("Error creating notification:", error);
      throw error;
    }
  }

  async getNotifications(clinicId?: number): Promise<Notification[]> {
    try {
      let query = db.select().from(notifications);
      if (clinicId) {
        query = query.where(eq(notifications.clinicId, clinicId));
      }
      return await query.orderBy(desc(notifications.createdAt));
    } catch (error) {
      console.error("Error fetching notifications:", error);
      throw error;
    }
  }

  async markNotificationAsRead(notificationId: number): Promise<void> {
    try {
      await db
        .update(notifications)
        .set({ isRead: true })
        .where(eq(notifications.id, notificationId));
    } catch (error) {
      console.error("Error marking notification as read:", error);
      throw error;
    }
  }
  
  async getMetric(metricName: string): Promise<SiteMetric | undefined> {
    try {
      const [metric] = await db
        .select()
        .from(siteMetrics)
        .where(eq(siteMetrics.metricName, metricName));
      return metric;
    } catch (error) {
      console.error(`Error fetching metric ${metricName}:`, error);
      throw error;
    }
  }

  async setMetric(metricName: string, value: number): Promise<SiteMetric> {
    try {
      return await db.transaction(async (tx) => {
        const [currentMetric] = await tx
          .select()
          .from(siteMetrics)
          .where(eq(siteMetrics.metricName, metricName));
          
        if (currentMetric) {
          const [updatedMetric] = await tx
            .update(siteMetrics)
            .set({ 
              metricValue: value,
              lastUpdated: new Date()
            })
            .where(eq(siteMetrics.metricName, metricName))
            .returning();
          return updatedMetric;
        } else {
          const [newMetric] = await tx
            .insert(siteMetrics)
            .values({
              metricName,
              metricValue: value,
              lastUpdated: new Date()
            })
            .returning();
          return newMetric;
        }
      });
    } catch (error) {
      console.error(`Error setting metric ${metricName}:`, error);
      throw error;
    }
  }
  
  async incrementMetric(metricName: string, incrementBy: number = 1): Promise<SiteMetric> {
    try {
      // Using transaction to ensure atomic operation
      return await db.transaction(async (tx) => {
        // Get current metric
        const [currentMetric] = await tx
          .select()
          .from(siteMetrics)
          .where(eq(siteMetrics.metricName, metricName));
          
        if (currentMetric) {
          // Update existing metric
          const [updatedMetric] = await tx
            .update(siteMetrics)
            .set({ 
              metricValue: currentMetric.metricValue + incrementBy,
              lastUpdated: new Date()
            })
            .where(eq(siteMetrics.metricName, metricName))
            .returning();
          return updatedMetric;
        } else {
          // Create new metric if it doesn't exist
          const [newMetric] = await tx
            .insert(siteMetrics)
            .values({
              metricName,
              metricValue: incrementBy,
              lastUpdated: new Date()
            })
            .returning();
          return newMetric;
        }
      });
    } catch (error) {
      console.error(`Error incrementing metric ${metricName}:`, error);
      throw error;
    }
  }
  
  async logPageView(pageView: InsertPageView): Promise<PageView> {
    try {
      const [result] = await db
        .insert(pageViews)
        .values(pageView)
        .returning();
        
      // Increment total page views metric
      await this.incrementMetric('total_page_views');
      
      // If this is a unique path, increment unique pages viewed metric
      const pathCount = await db
        .select({ count: count() })
        .from(pageViews)
        .where(eq(pageViews.path, pageView.path));
        
      if (pathCount[0].count === 1) {
        await this.incrementMetric('unique_pages_viewed');
      }
      
      return result;
    } catch (error) {
      console.error("Error logging page view:", error);
      throw error;
    }
  }
  
  async getPageViews(limit: number = 100): Promise<PageView[]> {
    try {
      return await db
        .select()
        .from(pageViews)
        .orderBy(desc(pageViews.timestamp))
        .limit(limit);
    } catch (error) {
      console.error("Error fetching page views:", error);
      return [];
    }
  }
  
  async getPageViewsByPath(path: string): Promise<PageView[]> {
    try {
      return await db
        .select()
        .from(pageViews)
        .where(eq(pageViews.path, path))
        .orderBy(desc(pageViews.timestamp));
    } catch (error) {
      console.error(`Error fetching page views for path ${path}:`, error);
      return [];
    }
  }
  
  async getTopPaths(limit: number = 10): Promise<{path: string, count: number}[]> {
    try {
      const result = await db
        .select({
          path: pageViews.path,
          count: count()
        })
        .from(pageViews)
        .groupBy(pageViews.path)
        .orderBy(desc(count()))
        .limit(limit);
        
      return result;
    } catch (error) {
      console.error("Error fetching top paths:", error);
      return [];
    }
  }
  
  async getReferrers(limit: number = 10): Promise<{referrer: string, count: number}[]> {
    try {
      const result = await db
        .select({
          referrer: pageViews.referrer,
          count: count()
        })
        .from(pageViews)
        .where(
          pageViews.referrer !== null,
          pageViews.referrer !== ''
        )
        .groupBy(pageViews.referrer)
        .orderBy(desc(count()))
        .limit(limit);
        
      return result;
    } catch (error) {
      console.error("Error fetching referrers:", error);
      return [];
    }
  }
  
  async getBrowserStats(): Promise<{browser: string, count: number}[]> {
    try {
      const result = await db
        .select({
          browser: pageViews.browser,
          count: count()
        })
        .from(pageViews)
        .where(
          pageViews.browser !== null,
          pageViews.browser !== ''
        )
        .groupBy(pageViews.browser)
        .orderBy(desc(count()));
        
      return result;
    } catch (error) {
      console.error("Error fetching browser stats:", error);
      return [];
    }
  }
  
  async getDeviceStats(): Promise<{deviceType: string, count: number}[]> {
    try {
      const result = await db
        .select({
          deviceType: pageViews.deviceType,
          count: count()
        })
        .from(pageViews)
        .where(
          pageViews.deviceType !== null,
          pageViews.deviceType !== ''
        )
        .groupBy(pageViews.deviceType)
        .orderBy(desc(count()));
        
      return result;
    } catch (error) {
      console.error("Error fetching device stats:", error);
      return [];
    }
  }
  
  async getSiteSettings(): Promise<SiteSetting[]> {
    try {
      return await db
        .select()
        .from(siteSettings)
        .orderBy(siteSettings.settingName);
    } catch (error) {
      console.error("Error fetching site settings:", error);
      return [];
    }
  }
  
  async getSiteSetting(name: string): Promise<SiteSetting | undefined> {
    try {
      const [setting] = await db
        .select()
        .from(siteSettings)
        .where(eq(siteSettings.settingName, name));
      return setting;
    } catch (error) {
      console.error(`Error fetching site setting ${name}:`, error);
      return undefined;
    }
  }
  
  async updateSiteSetting(name: string, value: string, updatedBy: string): Promise<SiteSetting> {
    try {
      // First check if the setting exists
      const existing = await this.getSiteSetting(name);
      
      if (existing) {
        // Update existing setting
        const [updated] = await db
          .update(siteSettings)
          .set({
            settingValue: value,
            updatedAt: new Date(),
            updatedBy
          })
          .where(eq(siteSettings.settingName, name))
          .returning();
        return updated;
      } else {
        // Create new setting
        const [created] = await db
          .insert(siteSettings)
          .values({
            settingName: name,
            settingValue: value,
            updatedAt: new Date(),
            updatedBy
          })
          .returning();
        return created;
      }
    } catch (error) {
      console.error(`Error updating site setting ${name}:`, error);
      throw error;
    }
  }

  // Newsletter management methods
  async createNewsletterPost(post: InsertNewsletterPost): Promise<NewsletterPost> {
    try {
      const [newPost] = await db
        .insert(newsletterPosts)
        .values(post)
        .returning();
      return newPost;
    } catch (error) {
      console.error("Error creating newsletter post:", error);
      throw error;
    }
  }

  async getNewsletterPosts(publishedOnly: boolean = false): Promise<NewsletterPost[]> {
    try {
      let query = db
        .select()
        .from(newsletterPosts)
        .orderBy(desc(newsletterPosts.createdAt));
      
      if (publishedOnly) {
        query = query.where(eq(newsletterPosts.isPublished, true));
      }
      
      return await query;
    } catch (error) {
      console.error("Error fetching newsletter posts:", error);
      return [];
    }
  }

  async getNewsletterPostById(id: number): Promise<NewsletterPost | undefined> {
    try {
      const [post] = await db
        .select()
        .from(newsletterPosts)
        .where(eq(newsletterPosts.id, id));
      return post;
    } catch (error) {
      console.error(`Error fetching newsletter post ${id}:`, error);
      return undefined;
    }
  }

  async updateNewsletterPost(id: number, post: Partial<InsertNewsletterPost>): Promise<NewsletterPost | undefined> {
    try {
      const [updated] = await db
        .update(newsletterPosts)
        .set({ ...post, updatedAt: new Date() })
        .where(eq(newsletterPosts.id, id))
        .returning();
      return updated;
    } catch (error) {
      console.error(`Error updating newsletter post ${id}:`, error);
      return undefined;
    }
  }

  async deleteNewsletterPost(id: number): Promise<void> {
    try {
      await db
        .delete(newsletterPosts)
        .where(eq(newsletterPosts.id, id));
    } catch (error) {
      console.error(`Error deleting newsletter post ${id}:`, error);
      throw error;
    }
  }

  async publishNewsletterPost(id: number): Promise<NewsletterPost | undefined> {
    try {
      const [published] = await db
        .update(newsletterPosts)
        .set({ 
          isPublished: true, 
          publishedAt: new Date(),
          updatedAt: new Date()
        })
        .where(eq(newsletterPosts.id, id))
        .returning();
      return published;
    } catch (error) {
      console.error(`Error publishing newsletter post ${id}:`, error);
      return undefined;
    }
  }

  async getUnreadNewsletterCount(): Promise<number> {
    try {
      const posts = await db
        .select()
        .from(newsletterPosts)
        .where(eq(newsletterPosts.isPublished, true));
      
      return posts.length;
    } catch (error) {
      console.error("Error getting unread newsletter count:", error);
      return 0;
    }
  }

  // Newsletter subscription methods
  async subscribeToNewsletter(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription> {
    const [result] = await db
      .insert(newsletterSubscriptions)
      .values(subscription)
      .returning();
    return result;
  }

  async getNewsletterSubscriptions(): Promise<NewsletterSubscription[]> {
    return await db
      .select()
      .from(newsletterSubscriptions)
      .orderBy(desc(newsletterSubscriptions.subscribedAt));
  }

  async getNewsletterSubscriptionById(id: number): Promise<NewsletterSubscription | undefined> {
    const [subscription] = await db
      .select()
      .from(newsletterSubscriptions)
      .where(eq(newsletterSubscriptions.id, id));
    return subscription;
  }

  async updateNewsletterSubscriptionStatus(id: number, status: string): Promise<NewsletterSubscription | undefined> {
    const [subscription] = await db
      .update(newsletterSubscriptions)
      .set({ status })
      .where(eq(newsletterSubscriptions.id, id))
      .returning();
    return subscription;
  }

  async unsubscribeFromNewsletter(id: number): Promise<NewsletterSubscription | undefined> {
    const unsubscribedAt = new Date();
    const [subscription] = await db
      .update(newsletterSubscriptions)
      .set({ 
        status: 'unsubscribed',
        unsubscribedAt
      })
      .where(eq(newsletterSubscriptions.id, id))
      .returning();
    return subscription;
  }

  async getActiveSubscriptionsCount(): Promise<number> {
    const result = await db
      .select({ count: count() })
      .from(newsletterSubscriptions)
      .where(eq(newsletterSubscriptions.status, 'active'));
    return result[0].count;
  }

  async deleteNewsletterSubscription(id: number): Promise<void> {
    await db
      .delete(newsletterSubscriptions)
      .where(eq(newsletterSubscriptions.id, id));
  }

  // Unique visitors tracking
  async checkAndRecordVisitor(ipHash: string): Promise<boolean> {
    try {
      // Check if this IP hash already exists
      const [existing] = await db
        .select()
        .from(uniqueVisitors)
        .where(eq(uniqueVisitors.ipHash, ipHash));

      if (existing) {
        // Update last visit and increment visit count
        await db
          .update(uniqueVisitors)
          .set({ 
            lastVisit: new Date(),
            visitCount: existing.visitCount + 1
          })
          .where(eq(uniqueVisitors.ipHash, ipHash));
        return false; // Not a new visitor
      } else {
        // Insert new visitor
        await db.insert(uniqueVisitors).values({ ipHash });
        return true; // Is a new visitor
      }
    } catch (error) {
      console.error("Error checking/recording visitor:", error);
      return false;
    }
  }

  async getUniqueVisitorCount(): Promise<number> {
    const result = await db
      .select({ count: count() })
      .from(uniqueVisitors);
    return result[0].count;
  }

  // Device tokens for push notifications
  async registerDeviceToken(token: InsertDeviceToken): Promise<DeviceToken> {
    try {
      // Check if token already exists
      const [existing] = await db
        .select()
        .from(deviceTokens)
        .where(eq(deviceTokens.deviceToken, token.deviceToken));

      if (existing) {
        // Update existing token
        const [updated] = await db
          .update(deviceTokens)
          .set({ 
            isActive: true, 
            updatedAt: new Date(),
            subscriberId: token.subscriberId 
          })
          .where(eq(deviceTokens.deviceToken, token.deviceToken))
          .returning();
        return updated;
      }

      // Insert new token
      const [result] = await db
        .insert(deviceTokens)
        .values(token)
        .returning();
      return result;
    } catch (error) {
      console.error("Error registering device token:", error);
      throw error;
    }
  }

  async getActiveDeviceTokens(): Promise<string[]> {
    try {
      const tokens = await db
        .select({ token: deviceTokens.deviceToken })
        .from(deviceTokens)
        .where(eq(deviceTokens.isActive, true));
      return tokens.map(t => t.token);
    } catch (error) {
      console.error("Error getting active device tokens:", error);
      return [];
    }
  }

  async deactivateDeviceToken(token: string): Promise<void> {
    try {
      await db
        .update(deviceTokens)
        .set({ isActive: false, updatedAt: new Date() })
        .where(eq(deviceTokens.deviceToken, token));
    } catch (error) {
      console.error("Error deactivating device token:", error);
    }
  }
}

export const storage = new DatabaseStorage();

async function initializeDatabase() {
  try {
    console.log("Starting database initialization...");
    const clinicsCount = await db.select().from(clinics);
    console.log("Current clinics count:", clinicsCount.length);

    // Expected minimum clinics count (from CLINICS_DATA in clinicsData.ts)
    const EXPECTED_MIN_CLINICS = 2900;

    // Delete placeholder clinics (those with empty state field)
    const placeholderClinics = clinicsCount.filter(c => !c.state || c.state === '');
    if (placeholderClinics.length > 0) {
      console.log(`Found ${placeholderClinics.length} placeholder clinics with empty state. Removing...`);
      for (const clinic of placeholderClinics) {
        try {
          // Delete any notifications referencing this clinic first
          await db.delete(notifications).where(eq(notifications.clinicId, clinic.id));
          await db.delete(clinics).where(eq(clinics.id, clinic.id));
        } catch (deleteError) {
          console.error(`Error deleting clinic ${clinic.id}:`, deleteError);
        }
      }
      console.log("Placeholder clinics removed successfully");
    }

    // Refresh count after cleanup
    const updatedClinicsCount = await db.select().from(clinics);
    console.log("Updated clinics count after cleanup:", updatedClinicsCount.length);

    if (updatedClinicsCount.length === 0) {
      console.log("No clinics found, seeding with full data from CLINICS_DATA...");
      
      // Import and seed from the full clinics data (skip mockClinics)
      const { CLINICS_DATA } = await import('./clinicsData');
      console.log(`Seeding ${CLINICS_DATA.length} clinics from clinicsData...`);
      
      const newClinics = CLINICS_DATA.map(clinicData => ({
        name: clinicData.name,
        type: clinicData.type,
        services: clinicData.services,
        location: {
          lat: 0,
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
        verificationStatus: 'verified' as const,
        lastVerifiedAt: new Date(),
        lastVerifiedBy: 'system'
      }));
      
      // Batch insert in chunks of 100
      const BATCH_SIZE = 100;
      let seededCount = 0;
      for (let i = 0; i < newClinics.length; i += BATCH_SIZE) {
        const batch = newClinics.slice(i, i + BATCH_SIZE);
        try {
          await db.insert(clinics).values(batch);
          seededCount += batch.length;
          console.log(`Inserted batch ${Math.floor(i / BATCH_SIZE) + 1}, total: ${seededCount}`);
        } catch (batchError) {
          console.error(`Error inserting batch starting at ${i}:`, batchError);
        }
      }
      console.log(`Seeded ${seededCount} clinics from scratch`);

      // Also seed eligibility programs if needed
      const programsCount = await db.select().from(eligibilityPrograms);
      if (programsCount.length === 0) {
        const insertedPrograms = await db.insert(eligibilityPrograms).values(mockEligibilityPrograms).returning();
        console.log("Inserted eligibility programs:", insertedPrograms.length);
      }
    } else if (updatedClinicsCount.length < EXPECTED_MIN_CLINICS) {
      console.log(`Only ${updatedClinicsCount.length} clinics found (expected ${EXPECTED_MIN_CLINICS}+). Re-seeding with full data...`);
      
      // Import and seed from the full clinics data
      const { CLINICS_DATA } = await import('./clinicsData');
      console.log(`Seeding ${CLINICS_DATA.length} clinics from clinicsData...`);
      
      // Build set of existing clinic identifiers for fast lookup
      const existingSet = new Set(
        updatedClinicsCount.map(c => `${c.name}|${c.location?.address || ''}`)
      );
      
      // Filter to only new clinics and prepare batch
      const newClinics = CLINICS_DATA
        .filter(clinicData => !existingSet.has(`${clinicData.name}|${clinicData.address}`))
        .map(clinicData => ({
          name: clinicData.name,
          type: clinicData.type,
          services: clinicData.services,
          location: {
            lat: 0,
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
          verificationStatus: 'verified' as const,
          lastVerifiedAt: new Date(),
          lastVerifiedBy: 'system'
        }));
      
      console.log(`Found ${newClinics.length} new clinics to add...`);
      
      // Batch insert in chunks of 100 for efficiency
      const BATCH_SIZE = 100;
      let seededCount = 0;
      for (let i = 0; i < newClinics.length; i += BATCH_SIZE) {
        const batch = newClinics.slice(i, i + BATCH_SIZE);
        try {
          await db.insert(clinics).values(batch);
          seededCount += batch.length;
          console.log(`Inserted batch ${Math.floor(i / BATCH_SIZE) + 1}, total: ${seededCount}`);
        } catch (batchError) {
          console.error(`Error inserting batch starting at ${i}:`, batchError);
          // Try inserting one by one as fallback
          for (const clinic of batch) {
            try {
              await db.insert(clinics).values(clinic);
              seededCount++;
            } catch {
              // Skip individual errors
            }
          }
        }
      }
      console.log(`Seeded ${seededCount} additional clinics`);
    }

    // Ensure visitor count starts at 34348 if not already higher
    const [currentVisitors] = await db
      .select()
      .from(siteMetrics)
      .where(eq(siteMetrics.metricName, 'total_visits'));
    
    if (!currentVisitors) {
      // Create the metric with the baseline value
      await db.insert(siteMetrics).values({
        metricName: 'total_visits',
        metricValue: 34348,
        lastUpdated: new Date()
      });
      console.log("Initialized visitor count to 34348");
    } else if (currentVisitors.metricValue < 34348) {
      // Update to baseline if current value is lower
      await db
        .update(siteMetrics)
        .set({ metricValue: 34348, lastUpdated: new Date() })
        .where(eq(siteMetrics.metricName, 'total_visits'));
      console.log("Updated visitor count to 34348 (was lower)");
    }

    console.log("Database initialization completed successfully");
  } catch (error) {
    console.error("Error during database initialization:", error);
    throw error;
  }
}

initializeDatabase().catch(console.error);