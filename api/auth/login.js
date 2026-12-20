import {
  createSessionCookie,
  isAdminConfigured,
  passwordMatches
} from "../_lib/session.js";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!req.headers["content-type"]?.includes("application/json")) {
    return res.status(415).json({ error: "Send the login as JSON." });
  }
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ error: "The login data is invalid." });
  }
  if (!isAdminConfigured()) {
    return res.status(503).json({
      error: "Admin sign-in is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET."
    });
  }
  if (!passwordMatches(req.body?.password)) {
    return res.status(401).json({ error: "The password is incorrect." });
  }

  res.setHeader("Set-Cookie", createSessionCookie());
  return res.status(200).json({ authenticated: true });
}
