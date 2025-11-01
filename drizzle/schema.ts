import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, index } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Companies table - stores organization intelligence
 */
export const companies = mysqlTable("companies", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  domain: varchar("domain", { length: 255 }),
  industry: varchar("industry", { length: 255 }),
  size: varchar("size", { length: 100 }),
  location: text("location"),
  description: text("description"),
  website: varchar("website", { length: 500 }),
  linkedinUrl: varchar("linkedinUrl", { length: 500 }),
  revenue: varchar("revenue", { length: 100 }),
  foundedYear: int("foundedYear"),
  aiSummary: text("aiSummary"),
  lastEnriched: timestamp("lastEnriched"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  domainIdx: index("domain_idx").on(table.domain),
  nameIdx: index("name_idx").on(table.name),
}));

export type Company = typeof companies.$inferSelect;
export type InsertCompany = typeof companies.$inferInsert;

/**
 * Leads table - stores mined leads with AI scoring
 */
export const leads = mysqlTable("leads", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").references(() => companies.id),
  personId: int("personId").references(() => people.id),
  source: varchar("source", { length: 255 }).notNull(),
  sourceUrl: varchar("sourceUrl", { length: 1000 }),
  status: mysqlEnum("status", ["new", "qualified", "contacted", "converted", "rejected"]).default("new").notNull(),
  aiScore: int("aiScore"),
  aiReasoning: text("aiReasoning"),
  contactEmail: varchar("contactEmail", { length: 320 }),
  contactPhone: varchar("contactPhone", { length: 50 }),
  notes: text("notes"),
  tags: text("tags"),
  assignedTo: int("assignedTo").references(() => users.id),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  statusIdx: index("status_idx").on(table.status),
  scoreIdx: index("score_idx").on(table.aiScore),
  companyIdx: index("company_idx").on(table.companyId),
}));

export type Lead = typeof leads.$inferSelect;
export type InsertLead = typeof leads.$inferInsert;

/**
 * People table - industry "who's who" database
 */
export const people = mysqlTable("people", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  currentCompanyId: int("currentCompanyId").references(() => companies.id),
  currentTitle: varchar("currentTitle", { length: 255 }),
  linkedinUrl: varchar("linkedinUrl", { length: 500 }),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 50 }),
  location: text("location"),
  bio: text("bio"),
  education: text("education"),
  careerHistory: text("careerHistory"),
  skills: text("skills"),
  publications: text("publications"),
  speakingEngagements: text("speakingEngagements"),
  aiBackgroundSummary: text("aiBackgroundSummary"),
  influenceScore: int("influenceScore"),
  lastLinkedinSync: timestamp("lastLinkedinSync"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  nameIdx: index("name_idx").on(table.name),
  linkedinIdx: index("linkedin_idx").on(table.linkedinUrl),
  companyIdx: index("company_idx").on(table.currentCompanyId),
}));

export type Person = typeof people.$inferSelect;
export type InsertPerson = typeof people.$inferInsert;

/**
 * Competitors table - tracks competitor organizations
 */
export const competitors = mysqlTable("competitors", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").references(() => companies.id),
  name: varchar("name", { length: 255 }).notNull(),
  website: varchar("website", { length: 500 }),
  monitoringEnabled: boolean("monitoringEnabled").default(true).notNull(),
  monitoringFrequency: varchar("monitoringFrequency", { length: 50 }).default("daily"),
  lastChecked: timestamp("lastChecked"),
  changeCount: int("changeCount").default(0),
  priority: mysqlEnum("priority", ["low", "medium", "high", "critical"]).default("medium").notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  nameIdx: index("name_idx").on(table.name),
  priorityIdx: index("priority_idx").on(table.priority),
}));

export type Competitor = typeof competitors.$inferSelect;
export type InsertCompetitor = typeof competitors.$inferInsert;

/**
 * Products table - competitor product catalog
 */
export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  competitorId: int("competitorId").references(() => competitors.id),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 255 }),
  pricing: text("pricing"),
  features: text("features"),
  url: varchar("url", { length: 1000 }),
  aiAnalysis: text("aiAnalysis"),
  lastUpdated: timestamp("lastUpdated"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  competitorIdx: index("competitor_idx").on(table.competitorId),
  categoryIdx: index("category_idx").on(table.category),
}));

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

/**
 * Documents table - article and content repository
 */
export const documents = mysqlTable("documents", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 500 }).notNull(),
  url: varchar("url", { length: 1000 }),
  content: text("content"),
  aiSummary: text("aiSummary"),
  category: varchar("category", { length: 255 }),
  tags: text("tags"),
  author: varchar("author", { length: 255 }),
  publishedDate: timestamp("publishedDate"),
  sourceType: varchar("sourceType", { length: 100 }),
  embedding: text("embedding"),
  relevanceScore: int("relevanceScore"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  categoryIdx: index("category_idx").on(table.category),
  publishedIdx: index("published_idx").on(table.publishedDate),
}));

export type Document = typeof documents.$inferSelect;
export type InsertDocument = typeof documents.$inferInsert;

/**
 * Monitoring Jobs table - scheduled monitoring tasks
 */
export const monitoringJobs = mysqlTable("monitoring_jobs", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  type: mysqlEnum("type", ["competitor", "lead", "document", "linkedin", "custom"]).notNull(),
  targetId: int("targetId"),
  schedule: varchar("schedule", { length: 100 }),
  enabled: boolean("enabled").default(true).notNull(),
  lastRun: timestamp("lastRun"),
  nextRun: timestamp("nextRun"),
  status: mysqlEnum("status", ["idle", "running", "success", "failed"]).default("idle").notNull(),
  config: text("config"),
  createdBy: int("createdBy").references(() => users.id),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  typeIdx: index("type_idx").on(table.type),
  statusIdx: index("status_idx").on(table.status),
  nextRunIdx: index("next_run_idx").on(table.nextRun),
}));

export type MonitoringJob = typeof monitoringJobs.$inferSelect;
export type InsertMonitoringJob = typeof monitoringJobs.$inferInsert;

/**
 * Alerts table - system notifications
 */
export const alerts = mysqlTable("alerts", {
  id: int("id").autoincrement().primaryKey(),
  type: mysqlEnum("type", ["competitor_change", "new_lead", "linkedin_update", "system", "custom"]).notNull(),
  severity: mysqlEnum("severity", ["info", "warning", "critical"]).default("info").notNull(),
  title: varchar("title", { length: 500 }).notNull(),
  message: text("message"),
  relatedEntityType: varchar("relatedEntityType", { length: 100 }),
  relatedEntityId: int("relatedEntityId"),
  read: boolean("read").default(false).notNull(),
  userId: int("userId").references(() => users.id),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdx: index("user_idx").on(table.userId),
  readIdx: index("read_idx").on(table.read),
  severityIdx: index("severity_idx").on(table.severity),
}));

export type Alert = typeof alerts.$inferSelect;
export type InsertAlert = typeof alerts.$inferInsert;

/**
 * Scraping Sessions table - audit trail for scraping activities
 */
export const scrapingSessions = mysqlTable("scraping_sessions", {
  id: int("id").autoincrement().primaryKey(),
  jobId: int("jobId").references(() => monitoringJobs.id),
  targetUrl: varchar("targetUrl", { length: 1000 }).notNull(),
  status: mysqlEnum("status", ["pending", "running", "success", "failed"]).default("pending").notNull(),
  itemsFound: int("itemsFound").default(0),
  errorMessage: text("errorMessage"),
  duration: int("duration"),
  startedAt: timestamp("startedAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
}, (table) => ({
  jobIdx: index("job_idx").on(table.jobId),
  statusIdx: index("status_idx").on(table.status),
  startedIdx: index("started_idx").on(table.startedAt),
}));

export type ScrapingSession = typeof scrapingSessions.$inferSelect;
export type InsertScrapingSession = typeof scrapingSessions.$inferInsert;

/**
 * AI Analyses table - cache for AI-generated insights
 */
export const aiAnalyses = mysqlTable("ai_analyses", {
  id: int("id").autoincrement().primaryKey(),
  entityType: varchar("entityType", { length: 100 }).notNull(),
  entityId: int("entityId").notNull(),
  analysisType: varchar("analysisType", { length: 100 }).notNull(),
  prompt: text("prompt"),
  result: text("result"),
  model: varchar("model", { length: 100 }),
  tokensUsed: int("tokensUsed"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  entityIdx: index("entity_idx").on(table.entityType, table.entityId),
  typeIdx: index("type_idx").on(table.analysisType),
}));

export type AiAnalysis = typeof aiAnalyses.$inferSelect;
export type InsertAiAnalysis = typeof aiAnalyses.$inferInsert;

/**
 * Web Sources table - configuration for scraping targets
 */
export const webSources = mysqlTable("web_sources", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  url: varchar("url", { length: 1000 }).notNull(),
  type: mysqlEnum("type", ["lead_source", "news", "competitor", "linkedin", "custom"]).notNull(),
  enabled: boolean("enabled").default(true).notNull(),
  scrapingConfig: text("scrapingConfig"),
  lastScraped: timestamp("lastScraped"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  typeIdx: index("type_idx").on(table.type),
  enabledIdx: index("enabled_idx").on(table.enabled),
}));

export type WebSource = typeof webSources.$inferSelect;
export type InsertWebSource = typeof webSources.$inferInsert;
