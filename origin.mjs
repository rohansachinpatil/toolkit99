const host =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteOrigin = new URL(
  process.env.SITE_ORIGIN ||
    (host
      ? "https://" + host
      : "https://localhost:4179"),
).origin;
