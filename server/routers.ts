import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";
import * as aiService from "./services/aiService";
import * as scrapingService from "./services/scrapingService";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============================================================================
  // LEADS ROUTER
  // ============================================================================
  leads: router({
    list: protectedProcedure
      .input(
        z
          .object({
            status: z.string().optional(),
            minScore: z.number().optional(),
            limit: z.number().optional(),
          })
          .optional()
      )
      .query(async ({ input }) => {
        return db.getLeads(input);
      }),

    getById: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return db.getLeadById(input.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          companyId: z.number().optional(),
          personId: z.number().optional(),
          source: z.string(),
          sourceUrl: z.string().optional(),
          contactEmail: z.string().optional(),
          contactPhone: z.string().optional(),
          notes: z.string().optional(),
          tags: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const result = await db.createLead({
          ...input,
          assignedTo: ctx.user.id,
        });
        return result;
      }),

    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["new", "qualified", "contacted", "converted", "rejected"]).optional(),
          notes: z.string().optional(),
          tags: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateLead(id, data);
      }),

    analyzeLead: protectedProcedure
      .input(
        z.object({
          leadId: z.number(),
        })
      )
      .mutation(async ({ input }) => {
        const lead = await db.getLeadById(input.leadId);
        if (!lead) throw new Error("Lead not found");

        let company;
        let person;
        if (lead.companyId) company = await db.getCompanyById(lead.companyId);
        if (lead.personId) person = await db.getPersonById(lead.personId);

        const analysis = await aiService.analyzeLeadQuality({
          companyName: company?.name,
          companyIndustry: company?.industry || undefined,
          companySize: company?.size || undefined,
          personName: person?.name,
          personTitle: person?.currentTitle || undefined,
          source: lead.source,
          additionalContext: lead.notes || undefined,
        });

        await db.updateLead(lead.id, {
          aiScore: analysis.score,
          aiReasoning: analysis.reasoning,
        });

        await db.createAiAnalysis({
          entityType: "lead",
          entityId: lead.id,
          analysisType: "quality_score",
          result: JSON.stringify(analysis),
        });

        return analysis;
      }),
  }),

  // ============================================================================
  // COMPANIES ROUTER
  // ============================================================================
  companies: router({
    search: protectedProcedure
      .input(
        z.object({
          query: z.string(),
          limit: z.number().optional(),
        })
      )
      .query(async ({ input }) => {
        return db.searchCompanies(input.query, input.limit);
      }),

    getById: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return db.getCompanyById(input.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          name: z.string(),
          domain: z.string().optional(),
          industry: z.string().optional(),
          size: z.string().optional(),
          location: z.string().optional(),
          description: z.string().optional(),
          website: z.string().optional(),
          linkedinUrl: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        return db.createCompany(input);
      }),

    enrichFromWebsite: protectedProcedure
      .input(
        z.object({
          companyId: z.number(),
          websiteUrl: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        const scrapedData = await scrapingService.scrapeCompanyWebsite(input.websiteUrl);

        const updateData: any = {
          lastEnriched: new Date(),
        };

        if (scrapedData.description) {
          updateData.description = scrapedData.description;
        }

        if (scrapedData.text) {
          const summary = await aiService.summarizeDocument({
            title: scrapedData.title || "Company Website",
            content: scrapedData.text,
            url: input.websiteUrl,
          });
          updateData.aiSummary = summary.summary;
        }

        await db.updateCompany(input.companyId, updateData);

        return { success: true, data: updateData };
      }),
  }),

  // ============================================================================
  // PEOPLE ROUTER
  // ============================================================================
  people: router({
    search: protectedProcedure
      .input(
        z.object({
          query: z.string(),
          limit: z.number().optional(),
        })
      )
      .query(async ({ input }) => {
        return db.searchPeople(input.query, input.limit);
      }),

    getById: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return db.getPersonById(input.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          name: z.string(),
          currentCompanyId: z.number().optional(),
          currentTitle: z.string().optional(),
          linkedinUrl: z.string().optional(),
          email: z.string().optional(),
          phone: z.string().optional(),
          location: z.string().optional(),
          bio: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        return db.createPerson(input);
      }),

    syncLinkedIn: protectedProcedure
      .input(
        z.object({
          personId: z.number(),
          linkedinUrl: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        const linkedinData = await scrapingService.scrapeLinkedInProfile(input.linkedinUrl);

        const updateData: any = {
          lastLinkedinSync: new Date(),
        };

        if (linkedinData.name) updateData.name = linkedinData.name;
        if (linkedinData.headline) updateData.currentTitle = linkedinData.headline;
        if (linkedinData.location) updateData.location = linkedinData.location;
        if (linkedinData.about) updateData.bio = linkedinData.about;
        if (linkedinData.experience) updateData.careerHistory = JSON.stringify(linkedinData.experience);
        if (linkedinData.education) updateData.education = JSON.stringify(linkedinData.education);

        const person = await db.getPersonById(input.personId);
        if (person) {
          const analysis = await aiService.analyzePersonProfile({
            name: linkedinData.name || person.name,
            currentTitle: linkedinData.headline,
            careerHistory: linkedinData.experience?.join("\n"),
            education: linkedinData.education?.join("\n"),
            linkedinUrl: input.linkedinUrl,
          });

          updateData.aiBackgroundSummary = analysis.backgroundSummary;
          updateData.influenceScore =
            analysis.influenceLevel === "very_high" ? 90 : analysis.influenceLevel === "high" ? 70 : analysis.influenceLevel === "medium" ? 50 : 30;
        }

        await db.updatePerson(input.personId, updateData);

        return { success: true, data: updateData };
      }),
  }),

  // ============================================================================
  // COMPETITORS ROUTER
  // ============================================================================
  competitors: router({
    list: protectedProcedure.query(async () => {
      return db.getActiveCompetitors();
    }),

    getById: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return db.getCompetitorById(input.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          name: z.string(),
          website: z.string().optional(),
          companyId: z.number().optional(),
          priority: z.enum(["low", "medium", "high", "critical"]).optional(),
          monitoringFrequency: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        return db.createCompetitor({
          ...input,
          monitoringEnabled: true,
        });
      }),

    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          monitoringEnabled: z.boolean().optional(),
          priority: z.enum(["low", "medium", "high", "critical"]).optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateCompetitor(id, data);
      }),

    checkForChanges: protectedProcedure
      .input(
        z.object({
          competitorId: z.number(),
        })
      )
      .mutation(async ({ input }) => {
        const competitor = await db.getCompetitorById(input.competitorId);
        if (!competitor || !competitor.website) {
          throw new Error("Competitor not found or no website configured");
        }

        const sessionResult = await db.createScrapingSession({
          targetUrl: competitor.website,
          status: "running",
        });

        try {
          const changeResult = await scrapingService.detectWebpageChanges(competitor.website);

          await db.updateScrapingSession(sessionResult[0].insertId, {
            status: "success",
            completedAt: new Date(),
          });

          if (changeResult.changed) {
            await db.updateCompetitor(competitor.id, {
              lastChecked: new Date(),
              changeCount: (competitor.changeCount || 0) + 1,
            });

            await db.createAlert({
              type: "competitor_change",
              severity: "warning",
              title: `Change detected: ${competitor.name}`,
              message: `Website changes detected for ${competitor.name}`,
              relatedEntityType: "competitor",
              relatedEntityId: competitor.id,
            });
          } else {
            await db.updateCompetitor(competitor.id, {
              lastChecked: new Date(),
            });
          }

          return changeResult;
        } catch (error: any) {
          await db.updateScrapingSession(sessionResult[0].insertId, {
            status: "failed",
            errorMessage: error.message,
            completedAt: new Date(),
          });
          throw error;
        }
      }),
  }),

  // ============================================================================
  // DOCUMENTS ROUTER
  // ============================================================================
  documents: router({
    search: protectedProcedure
      .input(
        z.object({
          query: z.string(),
          limit: z.number().optional(),
        })
      )
      .query(async ({ input }) => {
        return db.searchDocuments(input.query, input.limit);
      }),

    getById: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return db.getDocumentById(input.id);
    }),

    getByCategory: protectedProcedure
      .input(
        z.object({
          category: z.string(),
          limit: z.number().optional(),
        })
      )
      .query(async ({ input }) => {
        return db.getDocumentsByCategory(input.category, input.limit);
      }),

    create: protectedProcedure
      .input(
        z.object({
          title: z.string(),
          url: z.string().optional(),
          content: z.string(),
          category: z.string().optional(),
          tags: z.string().optional(),
          author: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const summary = await aiService.summarizeDocument({
          title: input.title,
          content: input.content,
          url: input.url,
        });

        return db.createDocument({
          ...input,
          aiSummary: summary.summary,
          publishedDate: new Date(),
        });
      }),
  }),

  // ============================================================================
  // MONITORING ROUTER
  // ============================================================================
  monitoring: router({
    listJobs: protectedProcedure.query(async () => {
      return db.getActiveMonitoringJobs();
    }),

    createJob: protectedProcedure
      .input(
        z.object({
          name: z.string(),
          type: z.enum(["competitor", "lead", "document", "linkedin", "custom"]),
          targetId: z.number().optional(),
          schedule: z.string(),
          config: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        return db.createMonitoringJob({
          ...input,
          enabled: true,
          createdBy: ctx.user.id,
        });
      }),

    updateJob: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          enabled: z.boolean().optional(),
          schedule: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateMonitoringJob(id, data);
      }),
  }),

  // ============================================================================
  // ALERTS ROUTER
  // ============================================================================
  alerts: router({
    list: protectedProcedure
      .input(
        z
          .object({
            unreadOnly: z.boolean().optional(),
          })
          .optional()
      )
      .query(async ({ ctx, input }) => {
        return db.getUserAlerts(ctx.user.id, input?.unreadOnly);
      }),

    markAsRead: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      return db.markAlertAsRead(input.id);
    }),
  }),

  // ============================================================================
  // AI ASSISTANT ROUTER
  // ============================================================================
  ai: router({
    query: protectedProcedure
      .input(
        z.object({
          query: z.string(),
          context: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        return aiService.queryIntelligence(input.query, input.context);
      }),
  }),

  // ============================================================================
  // SCRAPING ROUTER
  // ============================================================================
  scraping: router({
    recentSessions: protectedProcedure
      .input(
        z
          .object({
            limit: z.number().optional(),
          })
          .optional()
      )
      .query(async ({ input }) => {
        return db.getRecentScrapingSessions(input?.limit);
      }),

    scrapeUrl: protectedProcedure
      .input(
        z.object({
          url: z.string(),
          type: z.enum(["company", "linkedin", "leads", "generic"]),
        })
      )
      .mutation(async ({ input }) => {
        const sessionResult = await db.createScrapingSession({
          targetUrl: input.url,
          status: "running",
        });

        try {
          let result: any = {};

          switch (input.type) {
            case "company":
              result = await scrapingService.scrapeCompanyWebsite(input.url);
              break;
            case "linkedin":
              result = await scrapingService.scrapeLinkedInProfile(input.url);
              break;
            case "leads":
              result = await scrapingService.scrapeLeadsFromPage(input.url, {});
              break;
            case "generic":
              result = { html: await scrapingService.scrapeWebpage(input.url) };
              break;
          }

          await db.updateScrapingSession(sessionResult[0].insertId, {
            status: "success",
            itemsFound: Array.isArray(result) ? result.length : 1,
            completedAt: new Date(),
          });

          return { success: true, data: result };
        } catch (error: any) {
          await db.updateScrapingSession(sessionResult[0].insertId, {
            status: "failed",
            errorMessage: error.message,
            completedAt: new Date(),
          });
          throw error;
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
