import { useEffect, useState } from "react";
import { useApp, apiFetch } from "../../context/AppContext";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import { COLORS, FONTS } from "../../styles/theme";
import { formatCount } from "../../utils/helpers";

const TRENDING = [
  { tag: "#design",     posts: 1240 },
  { tag: "#webdev",     posts: 980  },
  { tag: "#opensource", posts: 714  },
  { tag: "#react",      posts: 603  },
  { tag: "#darkmode",   posts: 421  },
];

// Uses: GET /api/users, POST /api/users/{id}/follow
export default function RightPanel({ setTab }) {
  const { currentUser } = useApp();
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    apiFetch("/users")
      .then((data) => setSuggestions(data.filter((u) => u.id !== currentUser?.id).slice(0, 3)))
      .catch(() => {});
  }, []);

  return (
    <aside style={{ width: 280, flexShrink: 0, padding: "24px 20px", display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Trending */}
      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 18, padding: 20 }}>
        <h3 style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Trending Now</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {TRENDING.map(({ tag, posts }, i) => (
            <div key={tag} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: `${COLORS.accent}18`, color: COLORS.muted, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.accentLight }}>{tag}</div>
                <div style={{ color: COLORS.muted, fontSize: 12 }}>{formatCount(posts)} posts</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Who to follow */}
      {suggestions.length > 0 && (
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 18, padding: 20 }}>
          <h3 style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Who to Follow</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {suggestions.map((user) => (
              <SuggestedUser key={user.id} user={user} onViewProfile={() => setTab("explore")} />
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

function SuggestedUser({ user, onViewProfile }) {
  const [followed,  setFollowed]  = useState(false);
  const [following, setFollowing] = useState(false);

  // POST /api/users/{id}/follow
  const handleFollow = async () => {
    setFollowing(true);
    try {
      await apiFetch(`/users/${user.id}/follow`, { method: "POST" });
      setFollowed(true);
    } catch (err) {
      console.error(err);
    } finally {
      setFollowing(false);
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Avatar user={user} size={38} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.username}</div>
        <div style={{ color: COLORS.muted, fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {user.bio?.slice(0, 30)}{user.bio?.length > 30 ? "…" : ""}
        </div>
      </div>
      <Button variant={followed ? "ghost" : "primary"} size="sm" onClick={followed ? onViewProfile : handleFollow} disabled={following} style={{ flexShrink: 0, padding: "5px 12px" }}>
        {following ? "..." : followed ? "View" : "Follow"}
      </Button>
    </div>
  );
}
