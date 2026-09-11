import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  projects: defineTable({
    code: v.string(),
    project_name: v.string(),
    amount: v.string(),
    donor: v.string(),
    category: v.string(),
    status: v.string(),
    priority: v.string(),
    alignment: v.string(),
    date: v.string(),
    description: v.string(),
  }).index("by_category", ["category"]),
  
  kpis: defineTable({
    totalValue: v.number(),
    activeProjects: v.number(),
    donorsEngaged: v.number(),
    completionRate: v.number(),
  }),

  // --- GLIS: Guurti Legislative Information System ---
  members: defineTable({
    fullName: v.string(),
    position: v.string(), // e.g., "Guddoomiye", "Xildhibaan"
    region: v.optional(v.string()), // Constituency/region
    status: v.string(), // "Active", "Retired", "Deceased"
    appointmentDate: v.string(),
    biography: v.optional(v.string()),
    photoUrl: v.optional(v.string()),
    contactInfo: v.optional(v.any()), // JSON representation of contact info
    updatedAt: v.number(),
  }).index("by_status", ["status"]),

  committees: defineTable({
    name: v.string(),
    mandate: v.string(),
    legalBasis: v.optional(v.string()),
    chairId: v.optional(v.id("members")),
    deputyChairId: v.optional(v.id("members")),
    secretaryId: v.optional(v.id("members")),
    memberIds: v.array(v.id("members")),
    status: v.string(), // "Active", "Dissolved"
    updatedAt: v.number(),
  }),

  bills: defineTable({
    institutionalId: v.string(), // e.g., JSL-GG-BILL-2027-001
    title: v.string(),
    description: v.string(),
    status: v.string(), // "Draft", "In Committee", "Passed", "Rejected"
    sponsorId: v.optional(v.id("members")),
    committeeId: v.optional(v.id("committees")),
    introducedDate: v.string(),
    passedDate: v.optional(v.string()),
    documentIds: v.array(v.id("documents")),
    updatedAt: v.number(),
  }).index("by_status", ["status"]).index("by_institutionalId", ["institutionalId"]),

  proceedings: defineTable({
    date: v.string(),
    sessionType: v.string(), // "Plenary", "Committee Hearing", etc.
    agenda: v.string(),
    transcriptUrl: v.optional(v.string()),
    videoUrl: v.optional(v.string()),
    audioUrl: v.optional(v.string()),
    decisions: v.optional(v.array(v.string())),
    updatedAt: v.number(),
  }).index("by_date", ["date"]),

  documents: defineTable({
    identifier: v.string(),
    title: v.string(),
    creator: v.string(),
    documentType: v.string(), // "Bill Text", "Amendment", "Report", "Archive"
    language: v.string(), // "so", "en", "ar"
    url: v.string(),
    preservationStatus: v.string(), // "Draft", "Final", "Archived"
    date: v.string(),
    updatedAt: v.number(),
  }).index("by_identifier", ["identifier"]),
});
