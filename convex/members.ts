import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("members").order("desc").collect();
  },
});

export const get = query({
  args: { id: v.id("members") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    fullName: v.string(),
    position: v.string(),
    region: v.optional(v.string()),
    status: v.string(),
    appointmentDate: v.string(),
    biography: v.optional(v.string()),
    photoUrl: v.optional(v.string()),
    contactInfo: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("members", {
      ...args,
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("members"),
    fullName: v.optional(v.string()),
    position: v.optional(v.string()),
    region: v.optional(v.string()),
    status: v.optional(v.string()),
    appointmentDate: v.optional(v.string()),
    biography: v.optional(v.string()),
    photoUrl: v.optional(v.string()),
    contactInfo: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, { ...updates, updatedAt: Date.now() });
  },
});
