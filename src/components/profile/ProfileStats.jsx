import { COLORS, FONTS } from "../../styles/theme";
import { formatCount } from "../../utils/helpers";

export default function ProfileStats({ posts, followers, following }) {
  const stats = [
    { label: "Posts",     value: posts },
    { label: "Followers", value: followers },
    { label: "Following", value: following },
  ];

  return (
    <div style={{ display: "flex", gap: 0 }}>
      {stats.map(({ label, value }, i) => (
        <div
          key={label}
          style={{
            flex: 1,
            textAlign: "center",
            padding: "16px 0",
            borderRight: i < stats.length - 1 ? `1px solid ${COLORS.border}` : "none",
            cursor: "default",
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 22 }}>
            {formatCount(value)}
          </div>
          <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 3 }}>{label}</div>
        </div>
      ))}
    </div>
  );
}
