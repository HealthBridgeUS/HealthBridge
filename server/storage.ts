import { clinics, eligibilityPrograms, contactSubmissions, type Clinic, type EligibilityProgram, type ContactSubmission, type InsertClinic, type InsertEligibilityProgram, type InsertContactSubmission } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getClinics(): Promise<Clinic[]>;
  getClinicById(id: number): Promise<Clinic | undefined>;
  getClinicsBySpecialty(specialty: string): Promise<Clinic[]>;
  getEligibilityPrograms(): Promise<EligibilityProgram[]>;
  submitContactForm(submission: InsertContactSubmission): Promise<ContactSubmission>;
}

export class DatabaseStorage implements IStorage {
  async getClinics(): Promise<Clinic[]> {
    return await db.select().from(clinics);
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
}

// Initialize the database with mock data
async function initializeDatabase() {
  const clinicsCount = await db.select().from(clinics);

  if (clinicsCount.length === 0) {
    // Import mock data
    const { mockClinics, mockEligibilityPrograms } = await import("@shared/mockData");

    // Insert mock clinics
    await db.insert(clinics).values(mockClinics.map(clinic => ({
      name: clinic.name,
      type: clinic.type,
      services: clinic.services,
      location: clinic.location,
      contact: clinic.contact,
      specialties: clinic.specialties
    })));

    // Insert mock eligibility programs
    await db.insert(eligibilityPrograms).values(mockEligibilityPrograms.map(program => ({
      name: program.name,
      description: program.description,
      requirements: program.requirements
    })));
  }
}

export const storage = new DatabaseStorage();
initializeDatabase().catch(console.error);