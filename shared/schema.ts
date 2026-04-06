import { pgTable, text, serial, integer, jsonb, boolean, timestamp, bigint, real } from "drizzle-orm/pg-core";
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
  verificationStatus: text("verification_status").notNull().default('unverified'),
  lastVerifiedAt: timestamp("last_verified_at"),
  lastVerifiedBy: text("last_verified_by"),
  isLocked: boolean("is_locked").default(false).notNull(),
  lockedReason: text("locked_reason"),
  lockedBy: text("locked_by"),
  lockedAt: timestamp("locked_at"),
  state: text("state").notNull().default(''),
  city: text("city").notNull().default(''),
  phone: text("phone").notNull().default(''),
  website: text("website").notNull().default(''),
  rating: real("rating").default(0),
  reviewCount: integer("review_count").default(0),
  hours: text("hours").notNull().default(''),
  languages: text("languages").array().notNull().default([]),
  additionalInfo: text("additional_info").notNull().default(''),
  priceRange: text("price_range").notNull().default('varies'),
});

export const clinicChanges = pgTable("clinic_changes", {
  id: serial("id").primaryKey(),
  clinicId: integer("clinic_id").notNull().references(() => clinics.id),
  fieldName: text("field_name").notNull(),
  oldValue: jsonb("old_value"),
  newValue: jsonb("new_value").notNull(),
  changeType: text("change_type").notNull(), // 'UPDATE', 'ADD', 'REMOVE'
  status: text("status").notNull().default('pending'), // 'pending', 'approved', 'rejected'
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
  submittedBy: text("submitted_by").notNull(),
  reviewedAt: timestamp("reviewed_at"),
  reviewedBy: text("reviewed_by"),
  reviewNotes: text("review_notes"),
  verificationDetails: jsonb("verification_details").$type<{
    requiredDocuments: string[],
    documentUrls: string[],
    verificationSteps: string[],
    completedSteps: string[]
  }>(),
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
  }>().notNull(),
  applicationInstructions: text("application_instructions").array().notNull().default([]),
  officialLinks: jsonb("official_links").$type<{
    title: string,
    url: string
  }[]>().notNull().default([])
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default('new'), // 'new', 'read', 'replied', 'archived'
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
  responseMessage: text("response_message"),
  respondedAt: timestamp("responded_at"),
});

export const siteMetrics = pgTable("site_metrics", {
  id: serial("id").primaryKey(),
  metricName: text("metric_name").notNull().unique(),
  metricValue: bigint("metric_value", { mode: "number" }).notNull().default(0),
  lastUpdated: timestamp("last_updated").defaultNow().notNull(),
});

export const pageViews = pgTable("page_views", {
  id: serial("id").primaryKey(),
  path: text("path").notNull(),
  referrer: text("referrer"),
  userAgent: text("user_agent"),
  deviceType: text("device_type"),
  browser: text("browser"),
  os: text("os"),
  country: text("country"),
  city: text("city"),
  viewDuration: integer("view_duration"),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  sessionId: text("session_id"),
});

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  settingName: text("setting_name").notNull().unique(),
  settingValue: text("setting_value"),
  description: text("description"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  updatedBy: text("updated_by"),
});

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email").unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  profileImageUrl: text("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  preferredLanguage: text("preferred_language").default("en"),
  phoneNumber: text("phone_number"),
  isEmailVerified: boolean("is_email_verified").default(false),
  isPhoneVerified: boolean("is_phone_verified").default(false),
});

export const emailSubscriptions = pgTable("email_subscriptions", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  subscribedToClinicId: integer("subscribed_to_clinic_id").references(() => clinics.id),
  notificationType: text("notification_type").notNull(), // 'clinic_updates', 'appointment_reminders', 'newsletters', etc.
  frequency: text("frequency").notNull().default('immediate'), // 'immediate', 'daily', 'weekly'
  enabled: boolean("enabled").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  clinicId: integer("clinic_id").notNull().references(() => clinics.id),
  appointmentDate: timestamp("appointment_date").notNull(),
  status: text("status").notNull().default('scheduled'), // 'scheduled', 'completed', 'cancelled', 'no-show'
  notes: text("notes"),
  providerName: text("provider_name"),
  serviceType: text("service_type"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  reminderSent: boolean("reminder_sent").default(false),
});

export const insertClinicSchema = createInsertSchema(clinics).omit({ 
  id: true,
  verificationStatus: true,
  lastVerifiedAt: true,
  lastVerifiedBy: true
});

export const insertClinicChangeSchema = createInsertSchema(clinicChanges).omit({ 
  id: true,
  status: true,
  submittedAt: true,
  reviewedAt: true,
  reviewedBy: true,
  reviewNotes: true
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({ id: true, createdAt: true });
export const insertReviewSchema = createInsertSchema(reviews).omit({ id: true, createdAt: true });
export const insertEligibilityProgramSchema = createInsertSchema(eligibilityPrograms).omit({ id: true });
export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({ 
  id: true, 
  status: true,
  responseMessage: true,
  respondedAt: true 
});

export const insertPageViewSchema = createInsertSchema(pageViews).omit({ 
  id: true,
  timestamp: true 
});

export const insertSiteSettingSchema = createInsertSchema(siteSettings).omit({
  id: true,
  updatedAt: true
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true, 
  createdAt: true, 
  updatedAt: true,
  isEmailVerified: true,
  isPhoneVerified: true
});

export const insertEmailSubscriptionSchema = createInsertSchema(emailSubscriptions).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertAppointmentSchema = createInsertSchema(appointments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  reminderSent: true
});

export type Clinic = typeof clinics.$inferSelect;
export type InsertClinic = z.infer<typeof insertClinicSchema>;
export type ClinicChange = typeof clinicChanges.$inferSelect;
export type InsertClinicChange = z.infer<typeof insertClinicChangeSchema>;
export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;
export type EligibilityProgram = typeof eligibilityPrograms.$inferSelect;
export type InsertEligibilityProgram = z.infer<typeof insertEligibilityProgramSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type SiteMetric = typeof siteMetrics.$inferSelect;
export type PageView = typeof pageViews.$inferSelect;
export type InsertPageView = z.infer<typeof insertPageViewSchema>;
export type SiteSetting = typeof siteSettings.$inferSelect;
export type InsertSiteSetting = z.infer<typeof insertSiteSettingSchema>;
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type EmailSubscription = typeof emailSubscriptions.$inferSelect;
export type InsertEmailSubscription = z.infer<typeof insertEmailSubscriptionSchema>;
export type Appointment = typeof appointments.$inferSelect;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;

// Donation tracking
export const donations = pgTable("donations", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  amount: text("amount").notNull(),
  message: text("message"),
  charity: text("charity"),
  paymentMethod: text("payment_method").default("paypal").notNull(),
  status: text("status").default("attempted").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

export const insertDonationSchema = createInsertSchema(donations).omit({ 
  id: true,
  createdAt: true
});

// Newsletter posts
export const newsletterPosts = pgTable("newsletter_posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  summary: text("summary").notNull(),
  author: text("author").notNull(),
  imageUrl: text("image_url"),
  isPublished: boolean("is_published").default(false).notNull(),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  category: text("category").default("general").notNull(),
  tags: text("tags").array().default([]).notNull(),
  priority: text("priority").default("normal").notNull(), // normal, high, urgent
});

export const insertNewsletterPostSchema = createInsertSchema(newsletterPosts).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

// Newsletter subscriptions
export const newsletterSubscriptions = pgTable("newsletter_subscriptions", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  status: text("status").notNull().default('active'), // 'active', 'unsubscribed', 'bounced'
  subscribedAt: timestamp("subscribed_at").defaultNow().notNull(),
  unsubscribedAt: timestamp("unsubscribed_at"),
  preferences: text("preferences").default('all').notNull(), // 'all', 'important_only', 'monthly'
});

export const insertNewsletterSubscriptionSchema = createInsertSchema(newsletterSubscriptions).omit({
  id: true,
  subscribedAt: true,
  unsubscribedAt: true
});

export type Donation = typeof donations.$inferSelect;
export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type NewsletterPost = typeof newsletterPosts.$inferSelect;
export type InsertNewsletterPost = z.infer<typeof insertNewsletterPostSchema>;
export type NewsletterSubscription = typeof newsletterSubscriptions.$inferSelect;
export type InsertNewsletterSubscription = z.infer<typeof insertNewsletterSubscriptionSchema>;

// Unique visitors tracking (by IP hash for privacy)
export const uniqueVisitors = pgTable("unique_visitors", {
  id: serial("id").primaryKey(),
  ipHash: text("ip_hash").notNull().unique(),
  firstVisit: timestamp("first_visit").defaultNow().notNull(),
  lastVisit: timestamp("last_visit").defaultNow().notNull(),
  visitCount: integer("visit_count").notNull().default(1),
});

export type UniqueVisitor = typeof uniqueVisitors.$inferSelect;

// iOS Push Notification Device Tokens
export const deviceTokens = pgTable("device_tokens", {
  id: serial("id").primaryKey(),
  deviceToken: text("device_token").notNull().unique(),
  platform: text("platform").notNull().default("ios"), // ios, android
  isActive: boolean("is_active").notNull().default(true),
  subscriberId: integer("subscriber_id").references(() => newsletterSubscriptions.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertDeviceTokenSchema = createInsertSchema(deviceTokens).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type DeviceToken = typeof deviceTokens.$inferSelect;
export type InsertDeviceToken = z.infer<typeof insertDeviceTokenSchema>;

export * from "./models/chat";