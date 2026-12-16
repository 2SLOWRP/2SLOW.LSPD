import { action, mutation } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";

const LIEUTENANT_RANKS = ["Lieutenant", "First Lieutenant", "Captain", "Major", "Colonel", "High Commander", "Police Chief", "Deputy Police Chief"];

export const exchangeDiscordCode = action({
  args: { code: v.string(), redirectUri: v.string() },
  handler: async (ctx, { code, redirectUri }) => {
    const clientId = process.env.DISCORD_CLIENT_ID;
    const clientSecret = process.env.DISCORD_CLIENT_SECRET;
    if (!clientId || !clientSecret) throw new Error("Discord OAuth not configured");

    const tokenRes = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
      }).toString(),
    });
    if (!tokenRes.ok) throw new Error("Token exchange failed");
    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    const userRes = await fetch("https://discord.com/api/users/@me", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!userRes.ok) throw new Error("Failed to fetch user");
    const discordUser = await userRes.json();

    const roster = await ctx.runQuery(api.roster.list, {});
    const entry = roster.find((r: any) => r.discord === discordUser.username || r.discordId === discordUser.id);
    const rank = entry?.rank || "";
    const canEdit = LIEUTENANT_RANKS.some((r) => rank.toLowerCase().includes(r.toLowerCase()));

    const sessionToken = crypto.randomUUID();
    await ctx.runMutation(api.auth.createSession, {
      token: sessionToken,
      discordId: discordUser.id,
      username: discordUser.username,
      rank,
      canEdit,
    });

    return { user: { id: discordUser.id, username: discordUser.username, rank, canEdit, token: sessionToken }, canEdit };
  },
});

export const createSession = mutation({
  args: { token: v.string(), discordId: v.string(), username: v.string(), rank: v.optional(v.string()), canEdit: v.boolean() },
  handler: async (ctx, args) => {
    await ctx.db.insert("discordSessions", { ...args, expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000 });
  },
});