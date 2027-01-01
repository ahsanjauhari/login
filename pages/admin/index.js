import { useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Login admin gagal."); return; }
    router.push("/admin/dashboard");
  }

  return (
    <>
      <Head><title>Admin</title></Head>
      <div className="admin-box">
        <h2>Login Admin</h2>
        <form onSubmit={handleSubmit}>
          <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username admin" autoComplete="username" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password admin" autoComplete="current-password" />
          {error && <p className="feedback is-error">{error}</p>}
          <button type="submit" className="btn-login">Masuk</button>
        </form>
      </div>
    </>
  );
}
