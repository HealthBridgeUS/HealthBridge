import { clinics, clinicChanges, eligibilityPrograms, contactSubmissions, reviews, notifications, siteMetrics, pageViews, siteSettings, type Clinic, type ClinicChange, type EligibilityProgram, type ContactSubmission, type Review, type Notification, type InsertClinic, type InsertClinicChange, type InsertEligibilityProgram, type InsertContactSubmission, type InsertReview, type InsertNotification, type SiteMetric, type PageView, type InsertPageView, type SiteSetting, type InsertSiteSetting } from "@shared/schema";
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

  // Change management
  submitClinicChange(change: InsertClinicChange): Promise<ClinicChange>;
  getClinicChanges(status?: string): Promise<ClinicChange[]>;
  getClinicChangeById(id: number): Promise<ClinicChange | undefined>;
  reviewClinicChange(id: number, approve: boolean, reviewedBy: string, notes?: string): Promise<void>;

  // Site analytics
  getMetric(metricName: string): Promise<SiteMetric | undefined>;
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
  
  // Contact management
  submitContactForm(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  getContactSubmissionById(id: number): Promise<ContactSubmission | undefined>;
  updateContactSubmissionStatus(id: number, status: string): Promise<ContactSubmission | undefined>;
  respondToContactSubmission(id: number, responseMessage: string): Promise<ContactSubmission | undefined>;
  getNewContactSubmissionsCount(): Promise<number>;
  deleteContactSubmission(id: number): Promise<void>;
  
  // Other operations
  getEligibilityPrograms(): Promise<EligibilityProgram[]>;
  getReviewsByClinicId(clinicId: number): Promise<Review[]>;
  submitReview(review: InsertReview): Promise<Review>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  getNotifications(clinicId?: number): Promise<Notification[]>;
  markNotificationAsRead(notificationId: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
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
}

export const storage = new DatabaseStorage();

async function initializeDatabase() {
  try {
    console.log("Starting database initialization...");
    const clinicsCount = await db.select().from(clinics);
    console.log("Current clinics count:", clinicsCount.length);

    if (clinicsCount.length === 0) {
      console.log("No clinics found, seeding database with mock data...");

      // Insert mock clinics
      const insertedClinics = await db.insert(clinics).values(
        mockClinics.map(clinic => ({
          ...clinic,
          verificationStatus: 'verified',
          lastVerifiedAt: new Date(),
          lastVerifiedBy: 'system'
        }))
      ).returning();
      console.log("Inserted clinics:", insertedClinics);

      // Insert mock eligibility programs
      const insertedPrograms = await db.insert(eligibilityPrograms).values(mockEligibilityPrograms).returning();
      console.log("Inserted eligibility programs:", insertedPrograms);
    }
    console.log("Database initialization completed successfully");
  } catch (error) {
    console.error("Error during database initialization:", error);
    throw error;
  }
}

initializeDatabase().catch(console.error);