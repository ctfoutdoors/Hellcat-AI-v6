import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";

/**
 * HELLCAT AI V4 - CARRIER DISPUTE CLAIMS MANAGEMENT SYSTEM
 * tRPC API Routers
 * 
 * Routers will be added incrementally as we build each phase:
 * - Phase 3: Cases module routers
 * - Phase 4: Evidence upload & OCR routers
 * - Phase 5: AI dispute letter routers
 * - Phase 6: ShipStation integration routers
 * - Phase 7: Gmail monitoring routers
 * - Phase 8: Inventory & PO routers
 * - Phase 9: CRM routers
 * - Phase 10: AI predictions routers
 * - Phase 11: Voice commands routers
 * - Phase 12: Analytics & reporting routers
 */

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Phase 3: Cases Module
  cases: router({
    list: protectedProcedure
      .input(z.object({
        status: z.string().optional(),
        caseType: z.string().optional(),
        carrier: z.string().optional(),
        searchTerm: z.string().optional(),
      }).optional())
      .query(async ({ ctx, input }) => {
        return await db.listCases({
          ...input,
          userId: ctx.user.id,
        });
      }),

    get: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getCaseById(input.id);
      }),

    create: protectedProcedure
      .input(z.object({
        title: z.string(),
        description: z.string().optional(),
        caseType: z.string(),
        carrier: z.string().optional(),
        trackingNumber: z.string().optional(),
        claimAmount: z.string().optional(),
        priority: z.enum(["low", "medium", "high", "urgent"]).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const caseNumber = `CASE-${Date.now()}`;
        return await db.createCase({
          ...input,
          caseNumber,
          createdBy: ctx.user.id,
        });
      }),

    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        status: z.string().optional(),
        priority: z.string().optional(),
        claimAmount: z.string().optional(),
        recoveredAmount: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        return await db.updateCase(id, updates as any);
      }),

    updateStatus: protectedProcedure
      .input(z.object({
        id: z.number(),
        status: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.addCaseActivity({
          caseId: input.id,
          activityType: "status_change",
          description: `Status changed to ${input.status}`,
          performedBy: ctx.user.id,
        });
        return await db.updateCase(input.id, { status: input.status as any });
      }),

    addNote: protectedProcedure
      .input(z.object({
        caseId: z.number(),
        content: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await db.addCaseNote({
          ...input,
          createdBy: ctx.user.id,
        });
      }),

    getNotes: protectedProcedure
      .input(z.object({ caseId: z.number() }))
      .query(async ({ input }) => {
        return await db.getCaseNotes(input.caseId);
      }),

    getActivities: protectedProcedure
      .input(z.object({ caseId: z.number() }))
      .query(async ({ input }) => {
        return await db.getCaseActivities(input.caseId);
      }),

    // Phase 4: AI Document Extraction
    extractFromDocument: protectedProcedure
      .input(z.object({
        fileName: z.string(),
        fileType: z.string(),
        fileData: z.string(), // base64 encoded
      }))
      .mutation(async ({ input, ctx }) => {
        return await db.extractCaseDataFromDocument(input, ctx.user.id);
      }),

    // Phase 5: AI Dispute Letter Generation
    generateLetter: protectedProcedure
      .input(z.object({ caseId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        return await db.generateDisputeLetter(input.caseId, ctx.user.id);
      }),

    getLetters: protectedProcedure
      .input(z.object({ caseId: z.number() }))
      .query(async ({ input }) => {
        return await db.getCaseLetters(input.caseId);
      }),

    getLetter: protectedProcedure
      .input(z.object({ letterId: z.number() }))
      .query(async ({ input }) => {
        return await db.getLetterById(input.letterId);
      }),

    updateLetter: protectedProcedure
      .input(z.object({
        letterId: z.number(),
        content: z.string().optional(),
        status: z.enum(["draft", "review", "sent", "archived"]).optional(),
      }))
      .mutation(async ({ input }) => {
        const { letterId, ...updates } = input;
        await db.updateLetter(letterId, updates);
        return { success: true };
      }),

    markLetterSent: protectedProcedure
      .input(z.object({ letterId: z.number() }))
      .mutation(async ({ input }) => {
        await db.markLetterAsSent(input.letterId);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
