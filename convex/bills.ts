import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("bills").order("desc").collect();
  },
});

export const get = query({
  args: { id: v.id("bills") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getByInstitutionalId = query({
  args: { institutionalId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("bills")
      .withIndex("by_institutionalId", (q) => q.eq("institutionalId", args.institutionalId))
      .first();
  },
});

export const create = mutation({
  args: {
    institutionalId: v.string(),
    title: v.string(),
    description: v.string(),
    status: v.string(),
    sponsorId: v.optional(v.id("members")),
    committeeId: v.optional(v.id("committees")),
    introducedDate: v.string(),
    passedDate: v.optional(v.string()),
    documentIds: v.array(v.id("documents")),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("bills", {
      ...args,
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("bills"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    status: v.optional(v.string()),
    sponsorId: v.optional(v.id("members")),
    committeeId: v.optional(v.id("committees")),
    introducedDate: v.optional(v.string()),
    passedDate: v.optional(v.string()),
    documentIds: v.optional(v.array(v.id("documents"))),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, { ...updates, updatedAt: Date.now() });
  },
});
