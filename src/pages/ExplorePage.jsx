import { useState, useEffect } from "react";
import { useApp, apiFetch } from "../context/AppContext";
import TopBar from "../components/layout/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import PostFeed from "../components/posts/PostFeed";
import { SearchIcon } from "../components/ui/Icons";
import { COLORS, FONTS } from "../styles/theme";

// Endpoints used in this page:
//   GET  /api/users                      → load all users for the grid
//   GET  /api/users/username/:username   → search user by exact username
//   POST /api/users/:id/follow           → follow a user
//   POST /api/users/:id/unfollow         → unfollow a user
export default function ExplorePage() {
  const { currentUser } = useApp();
  const [users,        setUsers]        = useState([]);
  const [query,        setQuery]        = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [searching,    setSearching]    = useState(false);

  // GET /api/users — load all users on mount
  useEffect(() => {
    apiFetch("/users")
      .then((data) => setUsers(data.filter((u) => u.id !== currentUser?.id)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // GET /api/users/username/:username — search by exact username on Enter
  const handleUsernameSearch = async (username) => {
    if (!username.trim()) return;
    setSearching(true);
    try {
      const found = await apiFetch(`/users/username/${username.trim()}`);
      setSelectedUser(found);
    } catch {
      // not found by exact name — fall through to filtered grid below
    } finally {
      setSearching(false);
    }
  };

  // Client-side filter for partial matches while typing
  const filtered = query.trim()
    ? users.filter((u) =>
        u.username.toLowerCase().includes(query.toLowerCase()) ||
        u.bio?.toLowerCase().includes(query.toLowerCase()))
    : users;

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
          onFocus={(e) => e.currentTarget.style.borderColor = COLORS.accent}
          onBlur={(e)  => e.currentTarget.style.borderColor = COLORS.border}
        >
          <SearchIcon size={18} color={COLORS.muted} />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedUser(null); }}
            onKeyDown={(e) => { if (e.key === "Enter") handleUsernameSearch(query); }}
            placeholder="Search by name or bio… (Enter to find exact username)"
            style={{
              flex: 1, background: "transparent", border: "none",
              color: COLORS.text, fontSize: 15, outline: "none",
              fontFamily: "'DM Sans', sans-serif",
            }}
          />
          {searching && <span style={{ color: COLORS.muted, fontSize: 13 }}>Searching...</span>}
        </div>

        {selectedUser ? (
          /* ── User detail view ── */
          <div>
            <button
              onClick={() => { setSelectedUser(null); }}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "none", border: "none", color: COLORS.muted,
                cursor: "pointer", marginBottom: 20, fontSize: 14,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              ← Back to Explore
            </button>
            <UserBanner
              user={selectedUser}
              onFollowChange={(updated) => {
                setUsers((prev) => prev.map((u) => u.id === updated.id ? updated : u));
                setSelectedUser(updated);
              }}
            />
            <div style={{ marginTop: 24 }}>
              <h3 style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 16, marginBottom: 16 }}>
                Posts by {selectedUser.username}
              </h3>
              <PostFeed filterUserId={selectedUser.id} />
            </div>
          </div>
        ) : (
          /* ── User grid ── */
          <div>
            <h3 style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 16, marginBottom: 18, color: COLORS.muted }}>
              {query ? `Results for "${query}"` : "People to discover"}
            </h3>
            {loading ? (
              <p style={{ color: COLORS.muted }}>Loading users...</p>
            ) : filtered.length === 0 ? (
              <p style={{ color: COLORS.muted, textAlign: "center", padding: "40px 0" }}>No users found.</p>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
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
        background: COLORS.card, border: `1px solid ${COLORS.border}`,
        borderRadius: 18, padding: 20, cursor: "pointer",
        transition: "all .2s", display: "flex", flexDirection: "column",
        alignItems: "center", gap: 12, textAlign: "center",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = COLORS.accent; e.currentTarget.style.transform = "translateY(-3px)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <Avatar user={user} size={56} />
      <div>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15 }}>{user.username}</div>
        <div style={{ color: COLORS.muted, fontSize: 12, marginTop: 4, lineHeight: 1.5 }}>
          {user.bio?.slice(0, 60)}{user.bio?.length > 60 ? "…" : ""}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 10 }}>
          <MiniStat label="Posts"     value={user.postsCount    ?? 0} />
          <MiniStat label="Followers" value={user.followersCount ?? 0} />
        </div>
      </div>
    </div>
  );
}

function UserBanner({ user, onFollowChange }) {
  const [following, setFollowing] = useState(false);
  const [followed,  setFollowed]  = useState(false);

  // POST /api/users/:id/follow  or  POST /api/users/:id/unfollow
  const handleFollow = async () => {
    setFollowing(true);
    try {
      const endpoint = followed
        ? `/users/${user.id}/unfollow`
        : `/users/${user.id}/follow`;
      const updated = await apiFetch(endpoint, { method: "POST" });
      setFollowed(!followed);
      onFollowChange?.(updated);
    } catch (err) {
      alert(err.message);
    } finally {
      setFollowing(false);
    }
  };

  return (
    <div style={{
      background: COLORS.card, border: `1px solid ${COLORS.border}`,
      borderRadius: 20, padding: 24,
      display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap",
    }}>
      <Avatar user={user} size={72} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22 }}>{user.username}</div>
        <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 4 }}>{user.email}</div>
        {user.bio && (
          <p style={{ marginTop: 10, fontSize: 14, lineHeight: 1.6, maxWidth: 400 }}>{user.bio}</p>
        )}
        <div style={{ display: "flex", gap: 20, marginTop: 14 }}>
          <Stat label="Posts"     value={user.postsCount     ?? 0} />
          <Stat label="Followers" value={user.followersCount ?? 0} />
          <Stat label="Following" value={user.followingCount ?? 0} />
        </div>
      </div>
      <Button
        variant={followed ? "ghost" : "primary"}
        onClick={handleFollow}
        disabled={following}
        style={{ alignSelf: "flex-start" }}
      >
        {following ? "..." : followed ? "Unfollow" : "Follow"}
      </Button>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontWeight: 700, fontSize: 18 }}>{value}</div>
      <div style={{ color: COLORS.muted, fontSize: 12 }}>{label}</div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontWeight: 700, fontSize: 14 }}>{value}</div>
      <div style={{ color: COLORS.muted, fontSize: 11 }}>{label}</div>
    </div>
  );
}
