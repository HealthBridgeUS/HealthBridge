import { Clinic, EligibilityProgram, ContactSubmission, InsertClinic, InsertEligibilityProgram, InsertContactSubmission } from "@shared/schema";
import { mockClinics, mockEligibilityPrograms } from "@shared/mockData";

export interface IStorage {
  getClinics(): Promise<Clinic[]>;
  getClinicById(id: number): Promise<Clinic | undefined>;
  getClinicsBySpecialty(specialty: string): Promise<Clinic[]>;
  getEligibilityPrograms(): Promise<EligibilityProgram[]>;
  submitContactForm(submission: InsertContactSubmission): Promise<ContactSubmission>;
}

export class MemStorage implements IStorage {
  private clinics: Map<number, Clinic>;
  private eligibilityPrograms: Map<number, EligibilityProgram>;
  private contactSubmissions: Map<number, ContactSubmission>;
  private currentContactId: number;

  constructor() {
    this.clinics = new Map(mockClinics.map(clinic => [clinic.id, clinic]));
    this.eligibilityPrograms = new Map(mockEligibilityPrograms.map(program => [program.id, program]));
    this.contactSubmissions = new Map();
    this.currentContactId = 1;
  }

  async getClinics(): Promise<Clinic[]> {
    return Array.from(this.clinics.values());
  }

  async getClinicById(id: number): Promise<Clinic | undefined> {
    return this.clinics.get(id);
  }

  async getClinicsBySpecialty(specialty: string): Promise<Clinic[]> {
    return Array.from(this.clinics.values()).filter(
      clinic => clinic.specialties.includes(specialty)
    );
  }

  async getEligibilityPrograms(): Promise<EligibilityProgram[]> {
    return Array.from(this.eligibilityPrograms.values());
  }

  async submitContactForm(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = this.currentContactId++;
    const contactSubmission: ContactSubmission = { ...submission, id };
    this.contactSubmissions.set(id, contactSubmission);
    return contactSubmission;
  }
}

export const storage = new MemStorage();
