import { COLORS } from "../../styles/theme";

export default function Avatar({ user, size = 40, style = {} }) {
  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : "??";

  // Generate a deterministic hue from username for variety
  const hue = user?.username
    ? [...user.username].reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360
    : 260;

  return (
    <div
      title={user?.username}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: `linear-gradient(135deg, hsl(${hue},70%,60%), hsl(${hue + 40},80%,55%))`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Syne', sans-serif",
        fontWeight: 700,
        fontSize: size * 0.32,
        color: "#fff",
        flexShrink: 0,
        border: `2px solid ${COLORS.border}`,
        cursor: "default",
        userSelect: "none",
        ...style,
      }}
    >
      {initials}
    </div>
  );
}
