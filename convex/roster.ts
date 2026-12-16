import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("roster").collect();
  },
});

export const upsert = mutation({
  args: {
    token: v.optional(v.string()),
    doc: v.object({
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
    }),
  },
  handler: async (ctx, { token, doc }) => {
    if (!token) throw new Error("Unauthorized");
    const session = await ctx.db
      .query("discordSessions")
      .withIndex("by_token", (q) => q.eq("token", token))
      .first();
    if (!session || !session.canEdit || session.expiresAt < Date.now()) {
      throw new Error("Unauthorized: Lieutenant+ required");
    }
    const existing = await ctx.db
      .query("roster")
      .withIndex("by_discord", (q) => q.eq("discord", doc.discord))
      .first();
    if (existing) {
      await ctx.db.patch(existing._id, doc);
      return existing._id;
    }
    return await ctx.db.insert("roster", doc);
  },
});