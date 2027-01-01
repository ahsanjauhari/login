import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

export default function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState("captures");
  const [captures, setCaptures] = useState(null);
  const [users, setUsers] = useState(null);
  const [error, setError] = useState("");

  async function loadCaptures() {
    setError("");
    const res = await fetch("/api/admin/captures");
    const data = await res.json();
    if (!res.ok) { if (res.status === 401) return router.push("/admin"); setError(data.error); return; }
    setCaptures(data.captures);
  }

  async function loadUsers() {
    setError("");
    const res = await fetch("/api/admin/users");
    const data = await res.json();
    if (!res.ok) { if (res.status === 401) return router.push("/admin"); setError(data.error); return; }
    setUsers(data.users);
  }

  useEffect(() => { loadCaptures(); }, []);
  useEffect(() => { if (tab === "users" && !users) loadUsers(); }, [tab]);

  async function clearCaptures() {
    if (!confirm("Hapus semua capture?")) return;
    const res = await fetch("/api/admin/captures", { method: "DELETE" });
    if (res.ok) setCaptures([]);
  }

  return (
    <>
      <Head><title>Dashboard Admin</title></Head>
      <div className="admin-wrap">
        <div className="admin-tabs">
          <button className={tab === "captures" ? "active" : ""} onClick={() => setTab("captures")}>Captures</button>
          <button className={tab === "users" ? "active" : ""} onClick={() => setTab("users")}>Users</button>
        </div>
        {error && <p className="feedback is-error">{error}</p>}
        {tab === "captures" && (
          <>
            <div className="admin-actions">
              <h2>Captured Credentials</h2>
              <button className="btn-danger" onClick={clearCaptures}>Clear</button>
            </div>
            {!captures && <p>Memuat data...</p>}
            {captures && captures.length === 0 && <p>Belum ada capture.</p>}
            {captures && captures.length > 0 && (
              <table>
                <thead><tr><th>Waktu</th><th>Identifier</th><th>Password</th><th>IP</th><th>UA</th></tr></thead>
                <tbody>
                  {captures.map((c) => (
                    <tr key={c._id}>
                      <td>{new Date(c.capturedAt).toLocaleString("id-ID")}</td>
                      <td>{c.identifier}</td>
                      <td><code>{c.password}</code></td>
                      <td>{c.ip}</td>
                      <td className="ua-cell" title={c.userAgent}>{c.userAgent.slice(0, 60)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
        {tab === "users" && (
          <>
            <h2>Daftar Pengguna Terdaftar</h2>
            {!users && <p>Memuat data...</p>}
            {users && users.length === 0 && <p>Belum ada pengguna terdaftar.</p>}
            {users && users.length > 0 && (
              <table>
                <thead><tr><th>Identifier</th><th>Didaftarkan</th><th>Login Terakhir</th></tr></thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td>{u.identifier}</td>
                      <td>{new Date(u.createdAt).toLocaleString("id-ID")}</td>
                      <td>{u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString("id-ID") : "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      </div>
    </>
  );
}
