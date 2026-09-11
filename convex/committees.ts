import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("committees").order("desc").collect();
  },
});

export const get = query({
  args: { id: v.id("committees") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    mandate: v.string(),
    legalBasis: v.optional(v.string()),
    chairId: v.optional(v.id("members")),
    deputyChairId: v.optional(v.id("members")),
    secretaryId: v.optional(v.id("members")),
    memberIds: v.array(v.id("members")),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("committees", {
      ...args,
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("committees"),
    name: v.optional(v.string()),
    mandate: v.optional(v.string()),
    legalBasis: v.optional(v.string()),
    chairId: v.optional(v.id("members")),
    deputyChairId: v.optional(v.id("members")),
    secretaryId: v.optional(v.id("members")),
    memberIds: v.optional(v.array(v.id("members"))),
    status: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, { ...updates, updatedAt: Date.now() });
  },
});
