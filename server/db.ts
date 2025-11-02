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

import { cases, caseNotes, caseActivities, type InsertCase, type InsertCaseNote, type InsertCaseActivity } from "../drizzle/schema";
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
  
  await db.insert(caseNotes).values(noteData);
  return { success: true };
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


// ==================== PHASE 4: AI DOCUMENT EXTRACTION ====================

import { invokeLLM } from "./_core/llm";

interface DocumentExtractionInput {
  fileName: string;
  fileType: string;
  fileData: string; // base64 encoded
}

interface ExtractedCaseData {
  title?: string;
  description?: string;
  caseType?: string;
  carrier?: string;
  trackingNumber?: string;
  claimAmount?: string;
  priority?: string;
  confidence: Record<string, number>;
}

export async function extractCaseDataFromDocument(
  input: DocumentExtractionInput,
  userId: number
): Promise<ExtractedCaseData & { extractionId: number }> {
  try {
    // Prepare the prompt for LLM
    const systemPrompt = `You are an AI assistant specialized in extracting carrier dispute claim information from documents.
Extract the following information from carrier documents (invoices, tracking reports, emails, screenshots):

1. **Title**: A concise case title (e.g., "FedEx Late Delivery - Order #12345")
2. **Description**: Detailed description of the issue
3. **Case Type**: One of: "adjustments", "damages", "sla", "lost_package", "billing_dispute", "refund_request"
4. **Carrier**: One of: "fedex", "ups", "usps", "dhl", "other"
5. **Tracking Number**: The shipment tracking number
6. **Claim Amount**: Dollar amount being claimed (number only, no $ sign)
7. **Priority**: One of: "low", "medium", "high", "urgent"

Return ONLY a JSON object with this exact structure:
{
  "title": "extracted title",
  "description": "extracted description",
  "caseType": "one of the case types",
  "carrier": "one of the carriers",
  "trackingNumber": "tracking number",
  "claimAmount": "amount as number",
  "priority": "priority level",
  "confidence": {
    "title": 0.95,
    "description": 0.90,
    "caseType": 0.85,
    "carrier": 0.95,
    "trackingNumber": 0.98,
    "claimAmount": 0.90,
    "priority": 0.70
  }
}

Confidence scores should be between 0 and 1. If a field cannot be extracted, omit it from the response.`;

    // Determine content type for LLM
    let content: any[];
    if (input.fileType.startsWith('image/')) {
      // For images, send as image_url
      content = [
        {
          type: "text",
          text: `Extract carrier dispute claim information from this document (${input.fileName}).`
        },
        {
          type: "image_url",
          image_url: {
            url: input.fileData,
            detail: "high"
          }
        }
      ];
    } else if (input.fileType === 'application/pdf') {
      // For PDFs, send as file_url
      content = [
        {
          type: "text",
          text: `Extract carrier dispute claim information from this PDF document (${input.fileName}).`
        },
        {
          type: "file_url",
          file_url: {
            url: input.fileData,
            mime_type: "application/pdf"
          }
        }
      ];
    } else {
      throw new Error(`Unsupported file type: ${input.fileType}`);
    }

    // Call LLM with structured output
    const response = await invokeLLM({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: content as any }
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "case_extraction",
          strict: true,
          schema: {
            type: "object",
            properties: {
              title: { type: "string", description: "Case title" },
              description: { type: "string", description: "Detailed description" },
              caseType: { 
                type: "string", 
                enum: ["adjustments", "damages", "sla", "lost_package", "billing_dispute", "refund_request"],
                description: "Type of case"
              },
              carrier: { 
                type: "string", 
                enum: ["fedex", "ups", "usps", "dhl", "other"],
                description: "Carrier name"
              },
              trackingNumber: { type: "string", description: "Tracking number" },
              claimAmount: { type: "string", description: "Claim amount as number string" },
              priority: { 
                type: "string", 
                enum: ["low", "medium", "high", "urgent"],
                description: "Priority level"
              },
              confidence: {
                type: "object",
                properties: {
                  title: { type: "number" },
                  description: { type: "number" },
                  caseType: { type: "number" },
                  carrier: { type: "number" },
                  trackingNumber: { type: "number" },
                  claimAmount: { type: "number" },
                  priority: { type: "number" }
                },
                required: [],
                additionalProperties: false
              }
            },
            required: ["confidence"],
            additionalProperties: false
          }
        }
      }
    });

    // Parse the response
    const messageContent = response.choices[0].message.content;
    if (!messageContent) {
      throw new Error("No content in LLM response");
    }

    // Handle content as string or array
    const content_text = typeof messageContent === 'string' 
      ? messageContent 
      : JSON.stringify(messageContent);

    const extractedData: ExtractedCaseData = JSON.parse(content_text);

    // Ensure confidence object exists
    if (!extractedData.confidence) {
      extractedData.confidence = {};
    }

    // Save extraction history for learning
    const extractionId = await saveExtractionHistory({
      userId,
      fileName: input.fileName,
      fileType: input.fileType,
      extractedData: JSON.stringify(extractedData),
      confidenceScores: JSON.stringify(extractedData.confidence),
    });

    return { ...extractedData, extractionId };
  } catch (error) {
    console.error("[AI Extraction] Error:", error);
    throw new Error(`Failed to extract data from document: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}


// ==================== AI LEARNING SYSTEM ====================

import { extractionHistory, InsertExtractionHistory } from "../drizzle/schema";

/**
 * Save extraction history for learning purposes
 */
export async function saveExtractionHistory(
  data: InsertExtractionHistory
): Promise<number> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.insert(extractionHistory).values(data);
  return Number(result[0].insertId);
}

/**
 * Update extraction history with final user-corrected data
 */
export async function updateExtractionFeedback(
  id: number,
  finalData: any,
  wasModified: boolean
): Promise<void> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db
    .update(extractionHistory)
    .set({
      finalData: JSON.stringify(finalData),
      wasModified: wasModified ? 1 : 0,
    })
    .where(eq(extractionHistory.id, id));
}

/**
 * Get extraction accuracy stats for monitoring
 */
export async function getExtractionStats(userId: number) {
  const db = await getDb();
  if (!db) {
    return { total: 0, accepted: 0, modified: 0, accuracy: 0 };
  }

  const results = await db
    .select()
    .from(extractionHistory)
    .where(eq(extractionHistory.userId, userId));

  const total = results.length;
  const accepted = results.filter((r) => r.wasModified === 0).length;
  const modified = results.filter((r) => r.wasModified === 1).length;
  const accuracy = total > 0 ? (accepted / total) * 100 : 0;

  return { total, accepted, modified, accuracy };
}


// ==================== PHASE 5: AI DISPUTE LETTER GENERATION ====================

import { disputeLetters, InsertDisputeLetter, DisputeLetter } from "../drizzle/schema";

/**
 * Generate AI-powered dispute letter for a case
 */
export async function generateDisputeLetter(
  caseId: number,
  userId: number
): Promise<DisputeLetter> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Get case details
  const caseData = await getCaseById(caseId);
  if (!caseData) {
    throw new Error(`Case ${caseId} not found`);
  }

  // Get case notes for additional context
  const notes = await getCaseNotes(caseId);

  // Prepare prompt for LLM
  const systemPrompt = `You are a professional legal writer specializing in carrier dispute claims. Generate a formal, persuasive dispute letter to ${caseData.carrier || 'the carrier'} regarding a shipping issue.

The letter should:
1. Be professional and formal in tone
2. Clearly state the issue and desired resolution
3. Reference specific carrier service guarantees and terms
4. Include all relevant details (tracking numbers, dates, amounts)
5. Be firm but respectful
6. Request specific action and timeline
7. Follow standard business letter format

Use proper business letter structure with:
- Date
- Carrier address
- Subject line
- Professional greeting
- Clear problem statement
- Supporting evidence
- Requested resolution
- Professional closing`;

  const userPrompt = `Generate a dispute letter for the following case:

**Case Information:**
- Case Number: ${caseData.caseNumber}
- Case Type: ${caseData.caseType}
- Carrier: ${caseData.carrier || 'Unknown'}
- Tracking Number: ${caseData.trackingNumber || 'N/A'}
- Claim Amount: $${caseData.claimAmount || '0.00'}
- Priority: ${caseData.priority}

**Description:**
${caseData.description || 'No description provided'}

**Additional Notes:**
${notes.map(n => `- ${n.content}`).join('\n') || 'No additional notes'}

**Desired Outcome:**
Request a full refund/credit of $${caseData.claimAmount || '0.00'} due to ${caseData.caseType.toLowerCase()} issue.

Generate a complete, professional dispute letter that can be sent directly to the carrier's claims department.`;

  try {
    // Call LLM to generate letter
    const response = await invokeLLM({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
    });

    const letterContent = response.choices[0].message.content;
    if (!letterContent || typeof letterContent !== 'string') {
      throw new Error("Failed to generate letter content");
    }

    // Get the latest version number for this case
    const existingLetters = await db
      .select()
      .from(disputeLetters)
      .where(eq(disputeLetters.caseId, caseId))
      .orderBy(desc(disputeLetters.version));

    const nextVersion = existingLetters.length > 0 ? (existingLetters[0].version || 0) + 1 : 1;

    // Save the generated letter
    const letterData: InsertDisputeLetter = {
      caseId,
      version: nextVersion,
      content: letterContent,
      status: "draft",
      generatedBy: "ai",
      createdBy: userId,
    };

    const result = await db.insert(disputeLetters).values(letterData);
    const letterId = Number(result[0].insertId);

    // Fetch and return the created letter
    const createdLetter = await db
      .select()
      .from(disputeLetters)
      .where(eq(disputeLetters.id, letterId))
      .limit(1);

    if (createdLetter.length === 0) {
      throw new Error("Failed to retrieve created letter");
    }

    // Log activity
    await addCaseActivity({
      caseId,
      activityType: "letter_generated",
      description: `AI-generated dispute letter (version ${nextVersion})`,
      performedBy: userId,
    });

    return createdLetter[0];
  } catch (error) {
    console.error("[Letter Generation] Error:", error);
    throw new Error(`Failed to generate dispute letter: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Get all letters for a case
 */
export async function getCaseLetters(caseId: number): Promise<DisputeLetter[]> {
  const db = await getDb();
  if (!db) {
    return [];
  }

  return await db
    .select()
    .from(disputeLetters)
    .where(eq(disputeLetters.caseId, caseId))
    .orderBy(desc(disputeLetters.createdAt));
}

/**
 * Get a specific letter by ID
 */
export async function getLetterById(letterId: number): Promise<DisputeLetter | undefined> {
  const db = await getDb();
  if (!db) {
    return undefined;
  }

  const result = await db
    .select()
    .from(disputeLetters)
    .where(eq(disputeLetters.id, letterId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Update letter content
 */
export async function updateLetter(
  letterId: number,
  updates: Partial<InsertDisputeLetter>
): Promise<void> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db
    .update(disputeLetters)
    .set(updates)
    .where(eq(disputeLetters.id, letterId));
}

/**
 * Mark letter as sent
 */
export async function markLetterAsSent(letterId: number): Promise<void> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db
    .update(disputeLetters)
    .set({
      status: "sent",
      sentAt: new Date(),
    })
    .where(eq(disputeLetters.id, letterId));
}
