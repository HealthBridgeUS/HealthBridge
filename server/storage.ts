import { clinics, eligibilityPrograms, contactSubmissions, reviews, type Clinic, type EligibilityProgram, type ContactSubmission, type Review, type InsertClinic, type InsertEligibilityProgram, type InsertContactSubmission, type InsertReview } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import { mockClinics, mockEligibilityPrograms } from "@shared/mockData";

export interface IStorage {
  getClinics(): Promise<Clinic[]>;
  getClinicById(id: number): Promise<Clinic | undefined>;
  getClinicsBySpecialty(specialty: string): Promise<Clinic[]>;
  createClinic(clinic: InsertClinic): Promise<Clinic>;
  updateClinic(id: number, clinic: InsertClinic): Promise<Clinic | undefined>;
  getEligibilityPrograms(): Promise<EligibilityProgram[]>;
  submitContactForm(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getReviewsByClinicId(clinicId: number): Promise<Review[]>;
  submitReview(review: InsertReview): Promise<Review>;
}

export class DatabaseStorage implements IStorage {
  async getClinics(): Promise<Clinic[]> {
    try {
      const result = await db.select().from(clinics);
      console.log("Fetched clinics:", result);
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
    return result;
  }

  async updateClinic(id: number, clinic: InsertClinic): Promise<Clinic | undefined> {
    try {
      const [updatedClinic] = await db
        .update(clinics)
        .set(clinic)
        .where(eq(clinics.id, id))
        .returning();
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