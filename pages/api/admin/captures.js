import { connectDB } from "../../../lib/db";
import Capture from "../../../models/Capture";
import { getCookie, verifyToken } from "../../../lib/auth";

export default async function handler(req, res) {
  const token = getCookie(req, "admin_session");
  const payload = token && verifyToken(token);
  if (!payload || payload.role !== "admin") return res.status(401).json({ error: "Tidak diizinkan. Silakan login sebagai admin." });

  await connectDB();
  if (req.method === "DELETE") {
    await Capture.deleteMany({});
    return res.status(200).json({ ok: true });
  }
  const captures = await Capture.find({}).sort({ capturedAt: -1 }).limit(500).lean();
  return res.status(200).json({ captures });
}
