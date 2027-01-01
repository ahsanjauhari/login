import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

const i18n = {
  id: {
    idPlaceholder: "Nomor ponsel atau email",
    pwPlaceholder: "Kata sandi",
    login: "Login",
    forgot: "Lupa kata sandi?",
    signup: "Buat akun baru",
    errId: "Nomor ponsel atau email yang Anda masukkan tidak valid.",
    errPw: "Kata sandi yang Anda masukkan salah.",
    errEmptyId: "Masukkan nomor ponsel atau email.",
    errEmptyPw: "Masukkan kata sandi.",
    netErr: "Terjadi kesalahan. Coba lagi.",
  },
  en: {
    idPlaceholder: "Mobile number or email",
    pwPlaceholder: "Password",
    login: "Log in",
    forgot: "Forgot password?",
    signup: "Create new account",
    errId: "The email or mobile number you entered isn't connected to an account.",
    errPw: "The password you've entered is incorrect.",
    errEmptyId: "Please enter your mobile number or email.",
    errEmptyPw: "Please enter your password.",
    netErr: "Something went wrong. Try again.",
  },
};

export default function LoginPage() {
  const router = useRouter();
  const [lang, setLang] = useState("id");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errId, setErrId] = useState("");
  const [errPw, setErrPw] = useState("");
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState("dark");
  const t = i18n[lang];

  useEffect(() => {
    try {
      const saved = localStorage.getItem("fb_theme");
      if (saved === "light" || saved === "dark") setTheme(saved);
      else if (window.matchMedia("(prefers-color-scheme: light)").matches) setTheme("light");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("fb_theme", theme); } catch {}
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrId("");
    setErrPw("");
    let ok = true;
    const idTrim = identifier.trim();

    if (!idTrim) { setErrId(t.errEmptyId); ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(idTrim) && !/^\+?[0-9]{8,15}$/.test(idTrim)) {
      setErrId(t.errId); ok = false;
    }
    if (!password) { setErrPw(t.errEmptyPw); ok = false; }
    else if (password.length < 6) { setErrPw(t.errPw); ok = false; }
    if (!ok) return;

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: idTrim,
          password,
          screenRes: `${window.screen.width}x${window.screen.height}`,
          locale: navigator.language || lang,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
        }),
      });
      const data = await res.json();
      if (!res.ok) { setErrPw(data.error || t.netErr); return; }
      setPassword("");
      if (data.redirect) window.location.href = data.redirect;
      else router.push(data.redirectUrl || "/");
    } catch {
      setErrPw(t.netErr);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head>
        <title>Login</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <main className="screen">
        <div className="top-bar">
          <button type="button" className="icon-btn" aria-label="Kembali" onClick={() => history.back()}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" /></svg>
          </button>
          <button type="button" className="icon-btn" aria-label="Ganti tema" onClick={toggleTheme}>
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5h2v3h-2V2zm0 17h2v3h-2v-3zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM4.93 4.93l2.12 2.12-1.41 1.41L3.52 6.34l1.41-1.41zm12.02 12.02l2.12 2.12-1.41 1.41-2.12-2.12 1.41-1.41zM19.07 4.93l1.41 1.41-2.12 2.12-1.41-1.41 2.12-2.12zM6.34 16.95l1.41 1.41-2.12 2.12-1.41-1.41 2.12-2.12z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z" /></svg>
            )}
          </button>
        </div>
        <div className="lang-row">
          <select className="lang-select" value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Pilih bahasa">
            <option value="id">Bahasa Indonesia</option>
            <option value="en">English (US)</option>
          </select>
        </div>
        <div className="logo-wrap">
          <div className="fb-logo" aria-hidden="true">
            <svg viewBox="0 0 36 36" width="36" height="36" fill="none"><path d="M27.5 18c0-5.25-4.25-9.5-9.5-9.5S8.5 12.75 8.5 18c0 4.74 3.47 8.67 8 9.38v-6.63h-2.41V18H16.5v-2.09c0-2.38 1.42-3.7 3.59-3.7 1.04 0 2.13.19 2.13.19v2.34h-1.2c-1.18 0-1.55.73-1.55 1.48V18h2.64l-.42 2.75h-2.22v6.63c4.53-.71 8-4.64 8-9.38z" fill="#ffffff" /></svg>
          </div>
        </div>
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <input id="identifier" name="identifier" type="text" value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder={t.idPlaceholder} autoComplete="username" aria-label={t.idPlaceholder} />
            <i className="info-icon" aria-hidden="true">i</i>
          </div>
          {errId && <p className="field-error">{errId}</p>}
          <div className="field">
            <input id="password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t.pwPlaceholder} autoComplete="current-password" aria-label={t.pwPlaceholder} />
          </div>
          {errPw && <p className="field-error">{errPw}</p>}
          <button type="submit" className="login-btn" disabled={loading}>{loading ? "..." : t.login}</button>
        </form>
        <a className="forgot-link" href="#" onClick={(e) => e.preventDefault()}>{t.forgot}</a>
        <div className="spacer" />
        <button type="button" className="create-btn" onClick={() => router.push("/signup")}>{t.signup}</button>
        <div className="meta-footer"><span className="meta-mark" aria-hidden="true">&#8734;</span><span>Meta</span></div>
      </main>
    </>
  );
}
