import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  roster: defineTable({
    callsign: v.string(),
    discord: v.string(),
    rank: v.string(),
    characterName: v.optional(v.string()),
    adminRank: v.optional(v.string()),
    target: v.optional(v.string()),
    status: v.optional(v.string()),
    speedUnit: v.optional(v.boolean()),
    airship: v.optional(v.boolean()),
    motorcycle: v.optional(v.boolean()),
    negotiator: v.optional(v.boolean()),
    dispatch: v.optional(v.boolean()),
    discordId: v.optional(v.string()),
    citizenId: v.optional(v.string()),
  }).index("by_discord", ["discord"]),
  discordSessions: defineTable({
    token: v.string(),
    discordId: v.string(),
    username: v.string(),
    rank: v.optional(v.string()),
    canEdit: v.boolean(),
    expiresAt: v.number(),
  }).index("by_token", ["token"]),
});