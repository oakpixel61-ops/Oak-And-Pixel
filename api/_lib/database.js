import { neon } from "@neondatabase/serverless";

export function getDatabase(res) {
  if (!process.env.DATABASE_URL) {
    res.status(503).json({ error: "The inquiry database is not configured yet." });
    return null;
  }

  return neon(process.env.DATABASE_URL);
}
