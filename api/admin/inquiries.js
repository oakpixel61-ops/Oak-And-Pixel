import { getDatabase } from "../_lib/database.js";
import { isAdminRequest } from "../_lib/session.js";

const allowedStatuses = new Set(["new", "in_progress", "completed"]);

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET" && req.method !== "PATCH") {
    res.setHeader("Allow", "GET, PATCH");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!isAdminRequest(req)) {
    return res.status(401).json({ error: "Please sign in to view studio inquiries." });
  }

  const sql = getDatabase(res);
  if (!sql) return;

  if (req.method === "PATCH") {
    const { id, status } = req.body || {};
    if (!/^\d+$/.test(String(id)) || !allowedStatuses.has(status)) {
      return res.status(400).json({ error: "The inquiry or status is invalid." });
    }

    const updated = await sql`
      UPDATE inquiries
      SET status = ${status}
      WHERE id = ${id}
      RETURNING id, status
    `;
    if (updated.length === 0) {
      return res.status(404).json({ error: "That inquiry was not found." });
    }
    return res.status(200).json({ inquiry: updated[0] });
  }

  const inquiries = await sql`
    SELECT id, name, email, business, service, message, status, created_at
    FROM inquiries
    ORDER BY created_at DESC
    LIMIT 100
  `;
  return res.status(200).json({ inquiries });
}
