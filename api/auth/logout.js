import { clearSessionCookie, isAdminRequest } from "../_lib/session.js";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!isAdminRequest(req)) {
    return res.status(401).json({ error: "You are not signed in." });
  }

  res.setHeader("Set-Cookie", clearSessionCookie());
  return res.status(200).json({ authenticated: false });
}
