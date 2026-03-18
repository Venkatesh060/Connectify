import { COLORS } from "../../styles/theme";

const variants = {
  primary: {
    background: COLORS.accent,
    color: "#fff",
    border: "none",
    hoverBg: COLORS.accentLight,
    hoverShadow: `0 8px 24px ${COLORS.accentGlow}`,
  },
  ghost: {
    background: "transparent",
    color: COLORS.muted,
    border: `1px solid ${COLORS.border}`,
    hoverBg: COLORS.card,
    hoverShadow: "none",
  },
  danger: {
    background: "transparent",
    color: COLORS.red,
    border: `1px solid ${COLORS.red}33`,
    hoverBg: `${COLORS.red}18`,
    hoverShadow: "none",
  },
  icon: {
    background: "transparent",
    color: COLORS.muted,
    border: "none",
    hoverBg: COLORS.card,
    hoverShadow: "none",
  },
};

export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  style = {},
  title,
}) {
  const v = variants[variant] || variants.primary;
  const pad = size === "sm" ? "7px 14px" : size === "lg" ? "14px 28px" : "10px 20px";
  const fontSize = size === "sm" ? 13 : size === "lg" ? 16 : 14;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        padding: pad,
        background: v.background,
        color: v.color,
        border: v.border || "none",
        borderRadius: 10,
        fontWeight: 600,
        fontSize,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "all .2s",
        width: fullWidth ? "100%" : undefined,
        fontFamily: "'DM Sans', sans-serif",
        ...style,
      }}
      onMouseEnter={(e) => {
        if (disabled) return;
        e.currentTarget.style.background = v.hoverBg;
        e.currentTarget.style.boxShadow = v.hoverShadow;
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = v.background;
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {children}
    </button>
  );
}
