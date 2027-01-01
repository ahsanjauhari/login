import { connectDB } from "../../../lib/db";
import User from "../../../models/User";
import { getCookie, verifyToken } from "../../../lib/auth";

export default async function handler(req, res) {
  const token = getCookie(req, "admin_session");
  const payload = token && verifyToken(token);
  if (!payload || payload.role !== "admin") return res.status(401).json({ error: "Tidak diizinkan. Silakan login sebagai admin." });

  await connectDB();
  const users = await User.find({}, { passwordHash: 0 }).sort({ createdAt: -1 }).lean();
  return res.status(200).json({ users });
}
