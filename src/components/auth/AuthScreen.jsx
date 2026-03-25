import { useState } from "react";
import { useApp, apiFetch } from "../../context/AppContext";
import { Input } from "../ui/Input";
import Button from "../ui/Button";
import { COLORS } from "../../styles/theme";

export default function AuthScreen() {
  const { setCurrentUser } = useApp();
  const [mode,    setMode]    = useState("login");
  const [form,    setForm]    = useState({ username: "", email: "", password: "", bio: "" });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // POST /api/auth/login  or  POST /api/auth/signup
  const submit = async () => {
    if (!form.email || !form.password) { setError("Email and password are required."); return; }
    if (mode === "signup" && !form.username) { setError("Username is required."); return; }
    setError("");
    setLoading(true);
    try {
      const body = mode === "login"
        ? { email: form.email, password: form.password }
        : { username: form.username, email: form.email, password: form.password, bio: form.bio };

      const data = await apiFetch(`/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify(body),
      });

      localStorage.setItem("token", data.token);
      setCurrentUser(data.user);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", background: COLORS.bg, padding: 20,
      position: "relative", overflow: "hidden",
    }}>
      {/* Ambient background blobs */}
      <div style={{ position: "absolute", top: -120, left: -120, width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.accentGlow} 0%, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, #f472b622 0%, transparent 70%)", pointerEvents: "none" }} />

      <div className="anim-fade-up" style={{
        background: COLORS.surface, border: `1px solid ${COLORS.border}`,
        borderRadius: 24, padding: "48px 40px", width: "100%", maxWidth: 420, position: "relative", zIndex: 1,
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: "linear-gradient(135deg, #6c63ff, #f472b6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, color: "#fff" }}>C</span>
            </div>
            <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: "-0.5px" }}>Connectify</span>
          </div>
          <p style={{ color: COLORS.muted, fontSize: 14, marginTop: 10 }}>
            {mode === "login" ? "Welcome back 👋" : "Start your journey 🚀"}
          </p>
        </div>

        {/* Login / Signup toggle */}
        <div style={{ display: "flex", background: COLORS.card, borderRadius: 12, padding: 4, marginBottom: 28 }}>
          {["login", "signup"].map((m) => (
            <button key={m} onClick={() => { setMode(m); setError(""); }} style={{
              flex: 1, padding: "10px 0", border: "none", borderRadius: 9, cursor: "pointer",
              background: mode === m ? COLORS.accent : "transparent",
              color: mode === m ? "#fff" : COLORS.muted,
              fontWeight: 600, fontSize: 14, transition: "all .2s", fontFamily: "'DM Sans', sans-serif",
            }}>
              {m === "login" ? "Log In" : "Sign Up"}
            </button>
          ))}
        </div>

        {/* Form fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {mode === "signup" && <Input label="Username" name="username" value={form.username} onChange={handle} placeholder="aurora_dev" />}
          <Input label="Email"    name="email"    type="email"    value={form.email}    onChange={handle} placeholder="you@example.com" />
          <Input label="Password" name="password" type="password" value={form.password} onChange={handle} placeholder="••••••••" />
          {mode === "signup" && <Input label="Bio (optional)" name="bio" value={form.bio} onChange={handle} placeholder="Tell the world about you..." />}
        </div>

        {error && (
          <div style={{ marginTop: 16, padding: "11px 14px", background: "#ff4d4f18", border: "1px solid #ff4d4f44", borderRadius: 10, color: "#ff7875", fontSize: 13 }}>
            {error}
          </div>
        )}

        <Button variant="primary" fullWidth onClick={submit} disabled={loading} size="lg" style={{ marginTop: 24, borderRadius: 12 }}>
          {loading ? "Please wait..." : mode === "login" ? "Log In →" : "Create Account →"}
        </Button>

        <p style={{ textAlign: "center", color: COLORS.dim, fontSize: 12, marginTop: 24 }}>
          Connecting people. Building communities.
        </p>
      </div>
    </div>
  );
}
