import { useState } from "react";
import { useApp } from "../../context/AppContext";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import { ImageIcon, PlusIcon } from "../ui/Icons";
import { COLORS, FONTS } from "../../styles/theme";

const MAX_CHARS = 280;

export default function CreatePost() {
  const { currentUser, createPost } = useApp();
  const [content, setContent]       = useState("");
  const [focused, setFocused]       = useState(false);

  const remaining = MAX_CHARS - content.length;
  const canPost   = content.trim().length > 0 && remaining >= 0;

  const handleSubmit = () => {
    if (!canPost) return;
    createPost(content.trim());
    setContent("");
    setFocused(false);
  };

  return (
    <div style={{
      background: COLORS.card,
      border: `1px solid ${focused ? COLORS.dim : COLORS.border}`,
      borderRadius: 20,
      padding: 20,
      transition: "border-color .2s",
    }}>
      <div style={{ display: "flex", gap: 12 }}>
        <Avatar user={currentUser} size={44} style={{ marginTop: 2 }} />
        <div style={{ flex: 1 }}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="What's on your mind?"
            rows={focused || content ? 4 : 2}
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              color: COLORS.text,
              fontSize: 16,
              outline: "none",
              resize: "none",
              lineHeight: 1.65,
              fontFamily: "'DM Sans', sans-serif",
              transition: "rows .3s",
            }}
          />

          {/* Footer toolbar */}
          {(focused || content) && (
            <div className="anim-fade-in" style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 12,
              paddingTop: 12,
              borderTop: `1px solid ${COLORS.border}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Button variant="icon" size="sm" title="Add image" style={{ padding: 6, borderRadius: 8 }}>
                  <ImageIcon size={18} color={COLORS.muted} />
                </Button>
                {/* Character counter */}
                <span style={{
                  fontSize: 13,
                  color: remaining < 20 ? (remaining < 0 ? COLORS.red : COLORS.amber) : COLORS.muted,
                  fontWeight: remaining < 20 ? 600 : 400,
                }}>
                  {remaining}
                </span>
              </div>

              <Button variant="primary" onClick={handleSubmit} disabled={!canPost} size="sm" style={{ gap: 6 }}>
                <PlusIcon size={15} />
                Post
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
