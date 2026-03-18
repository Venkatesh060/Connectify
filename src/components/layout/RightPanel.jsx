import { useApp } from "../../context/AppContext";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import { COLORS, FONTS } from "../../styles/theme";
import { formatCount } from "../../utils/helpers";

const TRENDING = [
  { tag: "#design",     posts: 1240 },
  { tag: "#webdev",     posts: 980 },
  { tag: "#opensource", posts: 714 },
  { tag: "#react",      posts: 603 },
  { tag: "#darkmode",   posts: 421 },
];

export default function RightPanel({ setTab }) {
  const { users, currentUser } = useApp();

  const suggestions = Object.values(users).filter(
    (u) => u.id !== currentUser?.id
  ).slice(0, 3);

  return (
    <aside style={{
      width: 280,
      flexShrink: 0,
      padding: "24px 20px",
      display: "flex",
      flexDirection: "column",
      gap: 24,
    }}>
      {/* Trending */}
      <div style={{
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 18,
        padding: 20,
      }}>
        <h3 style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 15, marginBottom: 16 }}>
          Trending Now
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {TRENDING.map(({ tag, posts }, i) => (
            <div key={tag} style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = "0.7"}
              onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
            >
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: `${COLORS.accent}18`,
                color: COLORS.muted, fontSize: 12, fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {i + 1}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.accentLight }}>{tag}</div>
                <div style={{ color: COLORS.muted, fontSize: 12 }}>{formatCount(posts)} posts</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      <div style={{
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 18,
        padding: 20,
      }}>
        <h3 style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 15, marginBottom: 16 }}>
          Who to Follow
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {suggestions.map((user) => (
            <SuggestedUser key={user.id} user={user} onViewProfile={() => setTab("explore")} />
          ))}
        </div>
      </div>
    </aside>
  );
}

function SuggestedUser({ user, onViewProfile }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Avatar user={user} size={38} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {user.username}
        </div>
        <div style={{
          color: COLORS.muted, fontSize: 12,
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {user.bio?.slice(0, 32)}…
        </div>
      </div>
      <Button variant="ghost" size="sm" onClick={onViewProfile} style={{ flexShrink: 0, padding: "5px 12px" }}>
        Follow
      </Button>
    </div>
  );
}
