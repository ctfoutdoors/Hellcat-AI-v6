import { eq, desc, and, or, like, gte, lte, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  companies,
  InsertCompany,
  leads,
  InsertLead,
  people,
  InsertPerson,
  competitors,
  InsertCompetitor,
  products,
  InsertProduct,
  documents,
  InsertDocument,
  monitoringJobs,
  InsertMonitoringJob,
  alerts,
  InsertAlert,
  scrapingSessions,
  InsertScrapingSession,
  aiAnalyses,
  InsertAiAnalysis,
  webSources,
  InsertWebSource,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ============================================================================
// USER OPERATIONS
// ============================================================================

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============================================================================
// COMPANY OPERATIONS
// ============================================================================

export async function createCompany(company: InsertCompany) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(companies).values(company);
  return result;
}

export async function getCompanyById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(companies).where(eq(companies.id, id)).limit(1);
  return result[0];
}

export async function getCompanyByDomain(domain: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(companies).where(eq(companies.domain, domain)).limit(1);
  return result[0];
}

export async function searchCompanies(query: string, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(companies)
    .where(or(like(companies.name, `%${query}%`), like(companies.domain, `%${query}%`)))
    .limit(limit);
}

export async function updateCompany(id: number, data: Partial<InsertCompany>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(companies).set(data).where(eq(companies.id, id));
}

// ============================================================================
// LEAD OPERATIONS
// ============================================================================

export async function createLead(lead: InsertLead) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(leads).values(lead);
}

export async function getLeadById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
  return result[0];
}

export async function getLeads(filters?: {
  status?: string;
  minScore?: number;
  assignedTo?: number;
  limit?: number;
}) {
  const db = await getDb();
  if (!db) return [];

  let query = db.select().from(leads);

  const conditions = [];
  if (filters?.status) conditions.push(eq(leads.status, filters.status as any));
  if (filters?.minScore) conditions.push(gte(leads.aiScore, filters.minScore));
  if (filters?.assignedTo) conditions.push(eq(leads.assignedTo, filters.assignedTo));

  if (conditions.length > 0) {
    query = query.where(and(...conditions)) as any;
  }

  return query.orderBy(desc(leads.createdAt)).limit(filters?.limit || 100);
}

export async function updateLead(id: number, data: Partial<InsertLead>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(leads).set(data).where(eq(leads.id, id));
}

// ============================================================================
// PEOPLE OPERATIONS
// ============================================================================

export async function createPerson(person: InsertPerson) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(people).values(person);
}

export async function getPersonById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(people).where(eq(people.id, id)).limit(1);
  return result[0];
}

export async function getPersonByLinkedIn(linkedinUrl: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(people).where(eq(people.linkedinUrl, linkedinUrl)).limit(1);
  return result[0];
}

export async function searchPeople(query: string, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(people)
    .where(or(like(people.name, `%${query}%`), like(people.currentTitle, `%${query}%`)))
    .limit(limit);
}

export async function updatePerson(id: number, data: Partial<InsertPerson>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(people).set(data).where(eq(people.id, id));
}

// ============================================================================
// COMPETITOR OPERATIONS
// ============================================================================

export async function createCompetitor(competitor: InsertCompetitor) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(competitors).values(competitor);
}

export async function getCompetitorById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(competitors).where(eq(competitors.id, id)).limit(1);
  return result[0];
}

export async function getActiveCompetitors() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(competitors).where(eq(competitors.monitoringEnabled, true));
}

export async function updateCompetitor(id: number, data: Partial<InsertCompetitor>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(competitors).set(data).where(eq(competitors.id, id));
}

// ============================================================================
// PRODUCT OPERATIONS
// ============================================================================

export async function createProduct(product: InsertProduct) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(products).values(product);
}

export async function getProductsByCompetitor(competitorId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(products).where(eq(products.competitorId, competitorId));
}

export async function updateProduct(id: number, data: Partial<InsertProduct>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(products).set(data).where(eq(products.id, id));
}

// ============================================================================
// DOCUMENT OPERATIONS
// ============================================================================

export async function createDocument(document: InsertDocument) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(documents).values(document);
}

export async function getDocumentById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(documents).where(eq(documents.id, id)).limit(1);
  return result[0];
}

export async function searchDocuments(query: string, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(documents)
    .where(or(like(documents.title, `%${query}%`), like(documents.content, `%${query}%`)))
    .orderBy(desc(documents.publishedDate))
    .limit(limit);
}

export async function getDocumentsByCategory(category: string, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(documents)
    .where(eq(documents.category, category))
    .orderBy(desc(documents.publishedDate))
    .limit(limit);
}

// ============================================================================
// MONITORING JOB OPERATIONS
// ============================================================================

export async function createMonitoringJob(job: InsertMonitoringJob) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(monitoringJobs).values(job);
}

export async function getMonitoringJobById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(monitoringJobs).where(eq(monitoringJobs.id, id)).limit(1);
  return result[0];
}

export async function getActiveMonitoringJobs() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(monitoringJobs).where(eq(monitoringJobs.enabled, true));
}

export async function getDueMonitoringJobs() {
  const db = await getDb();
  if (!db) return [];

  const now = new Date();
  return db
    .select()
    .from(monitoringJobs)
    .where(and(eq(monitoringJobs.enabled, true), lte(monitoringJobs.nextRun, now)));
}

export async function updateMonitoringJob(id: number, data: Partial<InsertMonitoringJob>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(monitoringJobs).set(data).where(eq(monitoringJobs.id, id));
}

// ============================================================================
// ALERT OPERATIONS
// ============================================================================

export async function createAlert(alert: InsertAlert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(alerts).values(alert);
}

export async function getUserAlerts(userId: number, unreadOnly: boolean = false) {
  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(alerts.userId, userId)];
  if (unreadOnly) {
    conditions.push(eq(alerts.read, false));
  }

  return db
    .select()
    .from(alerts)
    .where(and(...conditions))
    .orderBy(desc(alerts.createdAt))
    .limit(100);
}

export async function markAlertAsRead(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(alerts).set({ read: true }).where(eq(alerts.id, id));
}

// ============================================================================
// SCRAPING SESSION OPERATIONS
// ============================================================================

export async function createScrapingSession(session: InsertScrapingSession) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(scrapingSessions).values(session);
}

export async function updateScrapingSession(id: number, data: Partial<InsertScrapingSession>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(scrapingSessions).set(data).where(eq(scrapingSessions.id, id));
}

export async function getRecentScrapingSessions(limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(scrapingSessions).orderBy(desc(scrapingSessions.startedAt)).limit(limit);
}

// ============================================================================
// AI ANALYSIS OPERATIONS
// ============================================================================

export async function createAiAnalysis(analysis: InsertAiAnalysis) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(aiAnalyses).values(analysis);
}

export async function getAiAnalysis(entityType: string, entityId: number, analysisType: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(aiAnalyses)
    .where(
      and(
        eq(aiAnalyses.entityType, entityType),
        eq(aiAnalyses.entityId, entityId),
        eq(aiAnalyses.analysisType, analysisType)
      )
    )
    .orderBy(desc(aiAnalyses.createdAt))
    .limit(1);

  return result[0];
}

// ============================================================================
// WEB SOURCE OPERATIONS
// ============================================================================

export async function createWebSource(source: InsertWebSource) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(webSources).values(source);
}

export async function getActiveWebSources(type?: string) {
  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(webSources.enabled, true)];
  if (type) {
    conditions.push(eq(webSources.type, type as any));
  }

  return db
    .select()
    .from(webSources)
    .where(and(...conditions));
}

export async function updateWebSource(id: number, data: Partial<InsertWebSource>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(webSources).set(data).where(eq(webSources.id, id));
}
