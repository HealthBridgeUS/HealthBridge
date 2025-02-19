import { pgTable, text, serial, integer, jsonb, boolean, timestamp } from "drizzle-orm/pg-core";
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

export const pendingChanges = pgTable("pending_changes", {
  id: serial("id").primaryKey(),
  clinicId: integer("clinic_id").notNull().references(() => clinics.id),
  changes: jsonb("changes").$type<Partial<InsertClinic>>().notNull(),
  status: text("status").notNull().default('pending'),
  submittedBy: text("submitted_by").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
  reviewedBy: text("reviewed_by"),
  reviewedAt: timestamp("reviewed_at"),
  reviewNotes: text("review_notes"),
});

export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  clinicId: integer("clinic_id").notNull().references(() => clinics.id),
  type: text("type").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  isRead: boolean("is_read").default(false).notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  clinicId: integer("clinic_id").notNull().references(() => clinics.id),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull(),
  authorName: text("author_name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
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
export const insertPendingChangeSchema = createInsertSchema(pendingChanges).omit({ 
  id: true, 
  submittedAt: true,
  reviewedAt: true,
  status: true,
  reviewedBy: true,
  reviewNotes: true
});
export const insertNotificationSchema = createInsertSchema(notifications).omit({ id: true, createdAt: true });
export const insertReviewSchema = createInsertSchema(reviews).omit({ id: true, createdAt: true });
export const insertEligibilityProgramSchema = createInsertSchema(eligibilityPrograms).omit({ id: true });
export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({ id: true });

export type Clinic = typeof clinics.$inferSelect;
export type InsertClinic = z.infer<typeof insertClinicSchema>;
export type PendingChange = typeof pendingChanges.$inferSelect;
export type InsertPendingChange = z.infer<typeof insertPendingChangeSchema>;
export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;
export type EligibilityProgram = typeof eligibilityPrograms.$inferSelect;
export type InsertEligibilityProgram = z.infer<typeof insertEligibilityProgramSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;