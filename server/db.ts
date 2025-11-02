import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { users, type InsertUser } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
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
      values.role = 'admin';
      updateSet.role = 'admin';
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
// HELLCAT AI V4 - DATABASE QUERY HELPERS
// ============================================================================

// TODO: Add query helpers for each module as we build them:
// - Cases module (Phase 3)
// - Shipments & Orders (Phase 6)
// - Inventory & Products (Phase 8)
// - CRM (Phase 9)
// - AI & Knowledge Base (Phase 10)
// - etc.


// ============================================================================
// CASES MODULE - Query Helpers
// ============================================================================

import { cases, caseNotes, caseActivities, type InsertCase } from "../drizzle/schema";

type InsertCaseNote = typeof caseNotes.$inferInsert;
type InsertCaseActivity = typeof caseActivities.$inferInsert;
import { desc, and, like, or, inArray } from "drizzle-orm";

export async function createCase(caseData: InsertCase) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const [newCase] = await db.insert(cases).values(caseData).$returningId();
  return newCase;
}

export async function getCaseById(caseId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const [caseRecord] = await db.select().from(cases).where(eq(cases.id, caseId)).limit(1);
  return caseRecord;
}

export async function listCases(filters?: {
  status?: string;
  caseType?: string;
  carrier?: string;
  searchTerm?: string;
  userId?: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const conditions = [];
  
  if (filters?.status) {
    conditions.push(eq(cases.status, filters.status as any));
  }
  
  if (filters?.caseType) {
    conditions.push(eq(cases.caseType, filters.caseType as any));
  }
  
  if (filters?.carrier) {
    conditions.push(eq(cases.carrier, filters.carrier as any));
  }
  
  if (filters?.searchTerm) {
    const term = `%${filters.searchTerm}%`;
    conditions.push(
      or(
        like(cases.trackingNumber, term),
        like(cases.caseNumber, term),
        like(cases.description, term)
      )
    );
  }
  
  if (filters?.userId) {
    conditions.push(eq(cases.createdBy, filters.userId));
  }
  
  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
  
  return await db
    .select()
    .from(cases)
    .where(whereClause)
    .orderBy(desc(cases.createdAt));
}

export async function updateCase(caseId: number, updates: Partial<InsertCase>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(cases).set(updates).where(eq(cases.id, caseId));
  return getCaseById(caseId);
}

export async function addCaseNote(noteData: InsertCaseNote) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const [note] = await db.insert(caseNotes).values(noteData).$returningId();
  return note;
}

export async function getCaseNotes(caseId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(caseNotes)
    .where(eq(caseNotes.caseId, caseId))
    .orderBy(desc(caseNotes.createdAt));
}

export async function addCaseActivity(activityData: InsertCaseActivity) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(caseActivities).values(activityData);
}

export async function getCaseActivities(caseId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(caseActivities)
    .where(eq(caseActivities.caseId, caseId))
    .orderBy(desc(caseActivities.createdAt));
}
