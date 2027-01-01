import { signUserToken, setAuthCookie } from "../../../lib/auth";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { username, password } = req.body || {};
  const ADMIN_USER = process.env.ADMIN_USER;
  const ADMIN_PASS = process.env.ADMIN_PASS;

  if (!ADMIN_USER || !ADMIN_PASS) return res.status(500).json({ error: "ADMIN_USER / ADMIN_PASS belum diset di server." });
  if (username !== ADMIN_USER || password !== ADMIN_PASS) return res.status(401).json({ error: "Username atau password admin salah." });

  const token = signUserToken({ role: "admin", username });
  setAuthCookie(res, "admin_session", token);
  return res.status(200).json({ ok: true });
}
