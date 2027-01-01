import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

export default function SignupPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("fb_theme");
      if (saved === "light" || saved === "dark") document.documentElement.setAttribute("data-theme", saved);
      else if (window.matchMedia("(prefers-color-scheme: light)").matches) document.documentElement.setAttribute("data-theme", "light");
      else document.documentElement.setAttribute("data-theme", "dark");
    } catch {}
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!identifier.trim() || !password) { setFeedback("Lengkapi semua kolom."); setIsError(true); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) { setFeedback(data.error || "Gagal mendaftar."); setIsError(true); }
      else {
        setFeedback("Akun berhasil dibuat. Mengalihkan...");
        setIsError(false);
        setTimeout(() => router.push("/"), 1200);
      }
    } catch {
      setFeedback("Terjadi kesalahan jaringan.");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head>
        <title>Create new account</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <main className="screen">
        <div className="top-bar">
          <button type="button" className="icon-btn" aria-label="Kembali" onClick={() => router.push("/")}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" /></svg>
          </button>
          <span />
        </div>
        <div className="logo-wrap">
          <div className="fb-logo" aria-hidden="true">
            <svg viewBox="0 0 36 36" width="36" height="36" fill="none"><path d="M27.5 18c0-5.25-4.25-9.5-9.5-9.5S8.5 12.75 8.5 18c0 4.74 3.47 8.67 8 9.38v-6.63h-2.41V18H16.5v-2.09c0-2.38 1.42-3.7 3.59-3.7 1.04 0 2.13.19 2.13.19v2.34h-1.2c-1.18 0-1.55.73-1.55 1.48V18h2.64l-.42 2.75h-2.22v6.63c4.53-.71 8-4.64 8-9.38z" fill="#ffffff" /></svg>
          </div>
        </div>
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <input value={identifier} onChange={(e) => setIdentifier(e.target.value)} type="text" placeholder="Nomor ponsel atau email" autoComplete="username" />
          </div>
          <div className="field">
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Buat kata sandi (min. 6 karakter)" autoComplete="new-password" />
          </div>
          {feedback && <p className={`field-error${isError ? "" : " is-ok"}`} role="status">{feedback}</p>}
          <button type="submit" className="login-btn" disabled={loading}>{loading ? "..." : "Daftar"}</button>
        </form>
        <div className="spacer" />
        <div className="meta-footer"><span className="meta-mark" aria-hidden="true">&#8734;</span><span>Meta</span></div>
      </main>
    </>
  );
}
