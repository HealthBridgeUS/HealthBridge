import { clinics, pendingChanges, eligibilityPrograms, contactSubmissions, reviews, notifications, type Clinic, type PendingChange, type EligibilityProgram, type ContactSubmission, type Review, type Notification, type InsertClinic, type InsertPendingChange, type InsertEligibilityProgram, type InsertContactSubmission, type InsertReview, type InsertNotification } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";
import { mockClinics, mockEligibilityPrograms } from "@shared/mockData";

export interface IStorage {
  // Existing methods
  getClinics(): Promise<Clinic[]>;
  getClinicById(id: number): Promise<Clinic | undefined>;
  getClinicsBySpecialty(specialty: string): Promise<Clinic[]>;
  createClinic(clinic: InsertClinic): Promise<Clinic>;
  updateClinic(id: number, clinic: InsertClinic): Promise<Clinic | undefined>;
  getEligibilityPrograms(): Promise<EligibilityProgram[]>;
  submitContactForm(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getReviewsByClinicId(clinicId: number): Promise<Review[]>;
  submitReview(review: InsertReview): Promise<Review>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  getNotifications(clinicId?: number): Promise<Notification[]>;
  markNotificationAsRead(notificationId: number): Promise<void>;

  // New methods for pending changes
  submitPendingChange(change: InsertPendingChange): Promise<PendingChange>;
  getPendingChanges(status?: string): Promise<PendingChange[]>;
  getPendingChangeById(id: number): Promise<PendingChange | undefined>;
  approvePendingChange(id: number, reviewedBy: string, notes?: string): Promise<void>;
  rejectPendingChange(id: number, reviewedBy: string, notes?: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Existing methods remain unchanged...
  async getClinics(): Promise<Clinic[]> {
    try {
      const result = await db.select().from(clinics);
      return result;
    } catch (error) {
      console.error("Error fetching clinics:", error);
      throw error;
    }
  }

  async createClinic(clinic: InsertClinic): Promise<Clinic> {
    const [result] = await db
      .insert(clinics)
      .values(clinic)
      .returning();

    // Create a notification for new clinic
    await this.createNotification({
      clinicId: result.id,
      type: "CREATE",
      message: `New clinic "${result.name}" has been added to the system.`,
      isRead: false
    });

    return result;
  }

  async updateClinic(id: number, clinic: InsertClinic): Promise<Clinic | undefined> {
    try {
      const [updatedClinic] = await db
        .update(clinics)
        .set(clinic)
        .where(eq(clinics.id, id))
        .returning();

      if (updatedClinic) {
        // Create a notification for clinic update
        await this.createNotification({
          clinicId: updatedClinic.id,
          type: "UPDATE",
          message: `Clinic "${updatedClinic.name}" information has been updated.`,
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
    const allClinics = await db.select().from(clinics);
    return allClinics.filter(clinic => clinic.specialties.includes(specialty));
  }

  async getEligibilityPrograms(): Promise<EligibilityProgram[]> {
    return await db.select().from(eligibilityPrograms);
  }

  async submitContactForm(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [result] = await db
      .insert(contactSubmissions)
      .values(submission)
      .returning();
    return result;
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
      let query = db
        .select()
        .from(notifications)
        .orderBy(desc(notifications.createdAt));

      if (clinicId) {
        query = query.where(eq(notifications.clinicId, clinicId));
      }

      return await query;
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

  // New methods for pending changes
  async submitPendingChange(change: InsertPendingChange): Promise<PendingChange> {
    try {
      const [result] = await db
        .insert(pendingChanges)
        .values(change)
        .returning();

      // Create a notification for the new pending change
      await this.createNotification({
        clinicId: change.clinicId,
        type: "PENDING_CHANGE",
        message: `New changes have been submitted for review.`,
        isRead: false
      });

      return result;
    } catch (error) {
      console.error("Error submitting pending change:", error);
      throw error;
    }
  }

  async getPendingChanges(status?: string): Promise<PendingChange[]> {
    try {
      let query = db.select().from(pendingChanges);

      if (status) {
        query = query.where(eq(pendingChanges.status, status));
      }

      return await query.orderBy(desc(pendingChanges.submittedAt));
    } catch (error) {
      console.error("Error fetching pending changes:", error);
      throw error;
    }
  }

  async getPendingChangeById(id: number): Promise<PendingChange | undefined> {
    try {
      const [result] = await db
        .select()
        .from(pendingChanges)
        .where(eq(pendingChanges.id, id));
      return result;
    } catch (error) {
      console.error("Error fetching pending change:", error);
      throw error;
    }
  }

  async approvePendingChange(id: number, reviewedBy: string, notes?: string): Promise<void> {
    try {
      const [pendingChange] = await db
        .select()
        .from(pendingChanges)
        .where(eq(pendingChanges.id, id));

      if (!pendingChange) {
        throw new Error("Pending change not found");
      }

      // Begin transaction
      await db.transaction(async (tx) => {
        // Update the clinic with approved changes
        await tx
          .update(clinics)
          .set(pendingChange.changes)
          .where(eq(clinics.id, pendingChange.clinicId));

        // Update the pending change status
        await tx
          .update(pendingChanges)
          .set({
            status: 'approved',
            reviewedBy,
            reviewedAt: new Date(),
            reviewNotes: notes
          })
          .where(eq(pendingChanges.id, id));

        // Create notification for approval
        await this.createNotification({
          clinicId: pendingChange.clinicId,
          type: "CHANGE_APPROVED",
          message: `Changes have been approved and applied to the clinic information.`,
          isRead: false
        });
      });
    } catch (error) {
      console.error("Error approving pending change:", error);
      throw error;
    }
  }

  async rejectPendingChange(id: number, reviewedBy: string, notes?: string): Promise<void> {
    try {
      const pendingChange = await this.getPendingChangeById(id);
      if (!pendingChange) {
        throw new Error("Pending change not found");
      }

      await db
        .update(pendingChanges)
        .set({
          status: 'rejected',
          reviewedBy,
          reviewedAt: new Date(),
          reviewNotes: notes
        })
        .where(eq(pendingChanges.id, id));

      // Create notification for rejection
      await this.createNotification({
        clinicId: pendingChange.clinicId,
        type: "CHANGE_REJECTED",
        message: `Proposed changes have been rejected. See review notes for details.`,
        isRead: false
      });
    } catch (error) {
      console.error("Error rejecting pending change:", error);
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
          name: clinic.name,
          type: clinic.type,
          services: clinic.services,
          location: clinic.location,
          contact: clinic.contact,
          specialties: clinic.specialties,
          acceptedInsurance: clinic.acceptedInsurance
        }))
      ).returning();
      console.log("Inserted clinics:", insertedClinics);

      // Insert mock eligibility programs
      const insertedPrograms = await db.insert(eligibilityPrograms).values(
        mockEligibilityPrograms.map(program => ({
          name: program.name,
          description: program.description,
          requirements: program.requirements
        }))
      ).returning();
      console.log("Inserted eligibility programs:", insertedPrograms);
    }
    console.log("Database initialization completed successfully");
  } catch (error) {
    console.error("Error during database initialization:", error);
    throw error;
  }
}

initializeDatabase().catch(console.error);