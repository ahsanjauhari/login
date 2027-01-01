import bcrypt from "bcryptjs";
import { connectDB } from "../../../lib/db";
import User from "../../../models/User";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { identifier, password } = req.body || {};
  if (!identifier || !password) return res.status(400).json({ error: "Identifier dan password wajib diisi." });
  if (password.length < 6) return res.status(400).json({ error: "Password minimal 6 karakter." });

  await connectDB();
  const existing = await User.findOne({ identifier: identifier.trim() });
  if (existing) return res.status(409).json({ error: "Akun dengan identifier ini sudah terdaftar." });

  const passwordHash = await bcrypt.hash(password, 10);
  await User.create({ identifier: identifier.trim(), passwordHash });
  return res.status(201).json({ ok: true });
}
