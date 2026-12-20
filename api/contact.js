import { getDatabase } from "./_lib/database.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedServices = new Set([
  "",
  "Brand & graphic design",
  "Web design & development",
  "Motion & digital extras",
  "Something else"
]);

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  if (!req.headers["content-type"]?.includes("application/json")) {
    return res.status(415).json({ error: "Send the form as JSON." });
  }

  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ error: "The form data is invalid." });
  }

  const { name, email, business = "", service = "", message, website = "" } = body;
  if (typeof website !== "string" || website.trim()) {
    return res.status(400).json({ error: "This submission could not be accepted." });
  }
  if (
    typeof name !== "string" || !name.trim() || name.length > 100 ||
    typeof email !== "string" || email.length > 254 || !emailPattern.test(email) ||
    typeof business !== "string" || business.length > 120 ||
    typeof service !== "string" || !allowedServices.has(service) ||
    typeof message !== "string" || message.trim().length < 20 || message.length > 4000
  ) {
    return res.status(400).json({ error: "Please check your details and project message." });
  }

  const sql = getDatabase(res);
  if (!sql) return;

  await sql`
    INSERT INTO inquiries (name, email, business, service, message)
    VALUES (${name.trim()}, ${email.trim()}, ${business.trim()}, ${service}, ${message.trim()})
  `;

  return res.status(201).json({ message: "Thanks — your inquiry has been sent to the studio." });
}
