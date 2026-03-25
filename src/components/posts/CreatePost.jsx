import { useState } from "react";
import { useApp, apiFetch } from "../../context/AppContext";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import { PlusIcon } from "../ui/Icons";
import { COLORS } from "../../styles/theme";

const MAX = 280;

// Uses: POST /api/posts
export default function CreatePost({ onPostCreated }) {
  const { currentUser } = useApp();
  const [content,    setContent]    = useState("");
  const [focused,    setFocused]    = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error,      setError]      = useState("");

  const remaining = MAX - content.length;
  const canPost   = content.trim().length > 0 && remaining >= 0 && !submitting;

  const handleSubmit = async () => {
    if (!canPost) return;
    setSubmitting(true);
    setError("");
    try {
      const post = await apiFetch("/posts", {
        method: "POST",
        body: JSON.stringify({ content: content.trim() }),
      });
      setContent("");
      setFocused(false);
      onPostCreated?.(post); // tell feed to prepend the new post
    } catch (err) {
      setError(err.message || "Failed to create post.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{
      background: COLORS.card,
      border: `1px solid ${focused ? COLORS.dim : COLORS.border}`,
      borderRadius: 20, padding: 20, transition: "border-color .2s",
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
              width: "100%", background: "transparent", border: "none",
              color: COLORS.text, fontSize: 16, outline: "none",
              resize: "none", lineHeight: 1.65, fontFamily: "'DM Sans', sans-serif",
            }}
          />

          {error && <p style={{ color: "#ff7875", fontSize: 13, marginTop: 4 }}>{error}</p>}

          {(focused || content) && (
            <div className="anim-fade-in" style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              marginTop: 12, paddingTop: 12, borderTop: `1px solid ${COLORS.border}`,
            }}>
              <span style={{
                fontSize: 13, fontWeight: remaining < 20 ? 600 : 400,
                color: remaining < 0 ? COLORS.red : remaining < 20 ? COLORS.amber : COLORS.muted,
              }}>
                {remaining} characters left
              </span>
              <Button variant="primary" onClick={handleSubmit} disabled={!canPost} size="sm">
                <PlusIcon size={15} />
                {submitting ? "Posting..." : "Post"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
