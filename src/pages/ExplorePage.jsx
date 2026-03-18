import { useState } from "react";
import { useApp } from "../context/AppContext";
import TopBar from "../components/layout/TopBar";
import Avatar from "../components/ui/Avatar";
import PostFeed from "../components/posts/PostFeed";
import { SearchIcon } from "../components/ui/Icons";
import { COLORS, FONTS } from "../styles/theme";

export default function ExplorePage() {
  const { users, currentUser } = useApp();
  const [query, setQuery]     = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const allUsers = Object.values(users).filter((u) => u.id !== currentUser?.id);

  const filtered = query.trim()
    ? allUsers.filter(
        (u) =>
          u.username.toLowerCase().includes(query.toLowerCase()) ||
          u.bio?.toLowerCase().includes(query.toLowerCase())
      )
    : allUsers;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <TopBar tab="explore" />

      <div style={{ flex: 1, padding: "24px 28px" }}>
        {/* Search bar */}
        <div style={{
          display: "flex", alignItems: "center", gap: 12,
          background: COLORS.card, border: `1.5px solid ${COLORS.border}`,
          borderRadius: 14, padding: "12px 16px", marginBottom: 28,
          transition: "border-color .2s",
        }}
          onFocus={() => {}}
        >
          <SearchIcon size={18} color={COLORS.muted} />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedUser(null); }}
            placeholder="Search people by name or bio…"
            style={{
              flex: 1, background: "transparent", border: "none",
              color: COLORS.text, fontSize: 15, outline: "none",
              fontFamily: "'DM Sans', sans-serif",
            }}
          />
        </div>

        {selectedUser ? (
          /* Selected user profile view */
          <div>
            <button
              onClick={() => setSelectedUser(null)}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "none", border: "none", color: COLORS.muted,
                cursor: "pointer", marginBottom: 20, fontSize: 14,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              ← Back to Explore
            </button>
            <UserPreview user={selectedUser} />
            <div style={{ marginTop: 24 }}>
              <h3 style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 16, marginBottom: 16 }}>
                Posts by {selectedUser.username}
              </h3>
              <PostFeed filterUserId={selectedUser.id} />
            </div>
          </div>
        ) : (
          /* User grid */
          <div>
            <h3 style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 16, marginBottom: 18, color: COLORS.muted }}>
              {query ? `Results for "${query}"` : "People to discover"}
            </h3>
            {filtered.length === 0 ? (
              <p style={{ color: COLORS.muted, textAlign: "center", padding: "40px 0" }}>No users found.</p>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
                {filtered.map((user) => (
                  <UserCard key={user.id} user={user} onClick={() => setSelectedUser(user)} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function UserCard({ user, onClick }) {
  return (
    <div
      onClick={onClick}
      className="anim-fade-up"
      style={{
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 18, padding: 20,
        cursor: "pointer", transition: "all .2s",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = COLORS.accent;
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = COLORS.border;
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <Avatar user={user} size={56} />
      <div>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15 }}>{user.username}</div>
        <div style={{ color: COLORS.muted, fontSize: 12, marginTop: 4, lineHeight: 1.5 }}>
          {user.bio?.slice(0, 60)}{user.bio?.length > 60 ? "…" : ""}
        </div>
      </div>
    </div>
  );
}

function UserPreview({ user }) {
  return (
    <div style={{
      background: COLORS.card, border: `1px solid ${COLORS.border}`,
      borderRadius: 20, padding: 24,
      display: "flex", alignItems: "center", gap: 20,
    }}>
      <Avatar user={user} size={72} />
      <div>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22 }}>{user.username}</div>
        <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 4 }}>{user.email}</div>
        {user.bio && <p style={{ marginTop: 10, fontSize: 14, lineHeight: 1.6, maxWidth: 400 }}>{user.bio}</p>}
      </div>
    </div>
  );
}
