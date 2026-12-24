// Keep canonical URLs on the public domain even if a Vercel preview omits SITE_ORIGIN.
export const siteOrigin = new URL(
  process.env.SITE_ORIGIN || "https://www.toolkit99.online",
).origin;
