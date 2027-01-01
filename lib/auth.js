import jwt from "jsonwebtoken";
import { serialize, parse } from "cookie";

const SECRET = process.env.JWT_SECRET || "dev-secret-change-me";

export function signUserToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: "7d" });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}

export function setAuthCookie(res, name, token) {
  res.setHeader(
    "Set-Cookie",
    serialize(name, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    })
  );
}

export function clearAuthCookie(res, name) {
  res.setHeader(
    "Set-Cookie",
    serialize(name, "", { path: "/", maxAge: 0 })
  );
}

export function getCookie(req, name) {
  const cookies = parse(req.headers.cookie || "");
  return cookies[name];
}
