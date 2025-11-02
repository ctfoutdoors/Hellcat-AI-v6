import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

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

  // TODO: Add feature routers here as we build each phase
});

export type AppRouter = typeof appRouter;
