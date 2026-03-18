import { COLORS } from "../../styles/theme";

export default function Badge({ children, color = COLORS.accent, style = {} }) {
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      padding: "3px 10px",
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 600,
      background: `${color}22`,
      color,
      border: `1px solid ${color}44`,
      ...style,
    }}>
      {children}
    </span>
  );
}

export function NotifDot({ count, style = {} }) {
  if (!count) return null;
  return (
    <div style={{
      position: "absolute", top: -5, right: -5,
      width: 18, height: 18, borderRadius: "50%",
      background: COLORS.pink, color: "#fff",
      fontSize: 10, fontWeight: 700,
      display: "flex", alignItems: "center", justifyContent: "center",
      border: `2px solid ${COLORS.bg}`,
      ...style,
    }}>
      {count > 9 ? "9+" : count}
    </div>
  );
}
