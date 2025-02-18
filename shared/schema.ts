import { pgTable, text, serial, integer, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const clinics = pgTable("clinics", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  services: jsonb("services").$type<{service: string, fee: number}[]>().notNull(),
  location: jsonb("location").$type<{lat: number, lng: number, address: string}>().notNull(),
  contact: text("contact").notNull(),
  specialties: text("specialties").array().notNull(),
  acceptedInsurance: text("accepted_insurance").array().notNull().default([]),
});

export const eligibilityPrograms = pgTable("eligibility_programs", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  requirements: jsonb("requirements").$type<{
    minIncome: number,
    maxIncome: number,
    requiredDocuments: string[],
    eligibleStates: string[]
  }>().notNull()
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
});

export const insertClinicSchema = createInsertSchema(clinics).omit({ id: true });
export const insertEligibilityProgramSchema = createInsertSchema(eligibilityPrograms).omit({ id: true });
export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({ id: true });

export type Clinic = typeof clinics.$inferSelect;
export type InsertClinic = z.infer<typeof insertClinicSchema>;
export type EligibilityProgram = typeof eligibilityPrograms.$inferSelect;
export type InsertEligibilityProgram = z.infer<typeof insertEligibilityProgramSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;