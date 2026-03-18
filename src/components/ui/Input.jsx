import { useState } from "react";
import { COLORS } from "../../styles/theme";

export function Input({ label, name, value, onChange, type = "text", placeholder, style = {} }) {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ width: "100%", ...style }}>
      {label && (
        <label style={{
          display: "block",
          fontSize: 11,
          fontWeight: 600,
          color: focused ? COLORS.accentLight : COLORS.muted,
          marginBottom: 6,
          letterSpacing: "0.6px",
          textTransform: "uppercase",
          transition: "color .2s",
        }}>
          {label}
        </label>
      )}
      <input
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          background: COLORS.card,
          border: `1.5px solid ${focused ? COLORS.accent : COLORS.border}`,
          borderRadius: 10,
          padding: "12px 14px",
          color: COLORS.text,
          fontSize: 14,
          outline: "none",
          transition: "border-color .2s, box-shadow .2s",
          boxShadow: focused ? `0 0 0 3px ${COLORS.accentGlow}` : "none",
        }}
      />
    </div>
  );
}

export function Textarea({ label, name, value, onChange, placeholder, rows = 4, style = {} }) {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ width: "100%", ...style }}>
      {label && (
        <label style={{
          display: "block",
          fontSize: 11,
          fontWeight: 600,
          color: focused ? COLORS.accentLight : COLORS.muted,
          marginBottom: 6,
          letterSpacing: "0.6px",
          textTransform: "uppercase",
          transition: "color .2s",
        }}>
          {label}
        </label>
      )}
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          background: COLORS.card,
          border: `1.5px solid ${focused ? COLORS.accent : COLORS.border}`,
          borderRadius: 10,
          padding: "12px 14px",
          color: COLORS.text,
          fontSize: 14,
          outline: "none",
          resize: "vertical",
          transition: "border-color .2s, box-shadow .2s",
          boxShadow: focused ? `0 0 0 3px ${COLORS.accentGlow}` : "none",
          lineHeight: 1.6,
        }}
      />
    </div>
  );
}
