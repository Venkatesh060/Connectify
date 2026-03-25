import { useState } from "react";
import { useApp, apiFetch } from "../context/AppContext";
import TopBar from "../components/layout/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import PostFeed from "../components/posts/PostFeed";
import { Input } from "../components/ui/Input";
import { EditIcon } from "../components/ui/Icons";
import { COLORS, FONTS } from "../styles/theme";

// Uses: PUT /api/users/{id}
export default function ProfilePage() {
  const { currentUser, setCurrentUser } = useApp();
  const [editOpen, setEditOpen] = useState(false);
  const [form,     setForm]     = useState({ username: currentUser?.username || "", email: currentUser?.email || "", bio: currentUser?.bio || "" });
  const [saving,   setSaving]   = useState(false);
  const [error,    setError]    = useState("");

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // PUT /api/users/{id}
  const handleSave = async () => {
    if (!form.username.trim()) return;
    setSaving(true);
    setError("");
    try {
      const updated = await apiFetch(`/users/${currentUser.id}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });
      setCurrentUser(updated);
      setEditOpen(false);
    } catch (err) {
      setError(err.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar tab="profile" />
        <div style={{ flex: 1, padding: "24px 28px" }}>

          {/* Profile card */}
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 20, overflow: "hidden", marginBottom: 24 }}>
            {/* Banner */}
            <div style={{ height: 100, background: `linear-gradient(135deg, ${COLORS.accent}44, #f472b644)`, position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.015) 20px, rgba(255,255,255,0.015) 40px)" }} />
            </div>

            <div style={{ padding: "0 24px 24px" }}>
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: -28, marginBottom: 16 }}>
                <Avatar user={currentUser} size={72} style={{ border: `3px solid ${COLORS.card}` }} />
                <Button variant="ghost" size="sm" onClick={() => { setForm({ username: currentUser?.username || "", email: currentUser?.email || "", bio: currentUser?.bio || "" }); setError(""); setEditOpen(true); }} style={{ gap: 6 }}>
                  <EditIcon size={14} />
                  Edit Profile
                </Button>
              </div>

              <div style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 22 }}>{currentUser?.username}</div>
              <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 3 }}>{currentUser?.email}</div>
              {currentUser?.bio && <p style={{ marginTop: 12, fontSize: 15, lineHeight: 1.65, maxWidth: 520, opacity: 0.85 }}>{currentUser.bio}</p>}

              {/* Stats */}
              <div style={{ marginTop: 20, background: COLORS.surface, borderRadius: 14, border: `1px solid ${COLORS.border}`, display: "flex" }}>
                {[
                  { label: "Posts",     value: currentUser?.postsCount     ?? 0 },
                  { label: "Followers", value: currentUser?.followersCount  ?? 0 },
                  { label: "Following", value: currentUser?.followingCount  ?? 0 },
                ].map(({ label, value }, i, arr) => (
                  <div key={label} style={{ flex: 1, textAlign: "center", padding: "16px 0", borderRight: i < arr.length - 1 ? `1px solid ${COLORS.border}` : "none" }}>
                    <div style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 22 }}>{value}</div>
                    <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 3 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <h3 style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 17, marginBottom: 18 }}>Your Posts</h3>
          <PostFeed filterUserId={currentUser?.id} />
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Modal isOpen={editOpen} onClose={() => setEditOpen(false)} title="Edit Profile">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Input label="Username" name="username" value={form.username} onChange={handle} placeholder="your_handle" />
          <Input label="Email"    name="email"    type="email" value={form.email} onChange={handle} placeholder="you@example.com" />
          <Input label="Bio"      name="bio"      value={form.bio}      onChange={handle} placeholder="Tell the world about yourself…" />
        </div>
        {error && <div style={{ marginTop: 12, padding: "10px 14px", background: "#ff4d4f18", border: "1px solid #ff4d4f44", borderRadius: 10, color: "#ff7875", fontSize: 13 }}>{error}</div>}
        <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "flex-end" }}>
          <Button variant="ghost" onClick={() => setEditOpen(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave} disabled={!form.username.trim() || saving}>
            {saving ? "Saving..." : "Save Profile"}
          </Button>
        </div>
      </Modal>
    </>
  );
}
