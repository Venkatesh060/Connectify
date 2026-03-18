import { useState } from "react";
import { useApp } from "../../context/AppContext";
import CommentItem from "./CommentItem";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import { SendIcon } from "../ui/Icons";
import { COLORS } from "../../styles/theme";

export default function CommentSection({ post }) {
  const { comments, currentUser, addComment } = useApp();
  const [text, setText] = useState("");

  const postComments = (post.comments || [])
    .map((id) => comments[id])
    .filter(Boolean)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    addComment(post.id, trimmed);
    setText("");
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div style={{ marginTop: 8 }}>
      {/* Comments list */}
      {postComments.length > 0 ? (
        <div>
          {postComments.map((c) => (
            <CommentItem key={c.id} comment={c} postId={post.id} />
          ))}
        </div>
      ) : (
        <p style={{ color: COLORS.muted, fontSize: 13, padding: "12px 0", fontStyle: "italic" }}>
          No comments yet. Be the first!
        </p>
      )}

      {/* Add comment */}
      <div style={{ display: "flex", gap: 10, marginTop: 14, alignItems: "flex-start" }}>
        <Avatar user={currentUser} size={32} style={{ marginTop: 2 }} />
        <div style={{ flex: 1, display: "flex", gap: 8 }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Write a comment… (Enter to send)"
            rows={2}
            style={{
              flex: 1,
              background: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 10,
              padding: "9px 12px",
              color: COLORS.text,
              fontSize: 13,
              outline: "none",
              resize: "none",
              lineHeight: 1.5,
              transition: "border-color .2s",
            }}
            onFocus={(e) => (e.target.style.borderColor = COLORS.accent)}
            onBlur={(e)  => (e.target.style.borderColor = COLORS.border)}
          />
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={!text.trim()}
            size="sm"
            style={{ alignSelf: "flex-end", padding: "9px 12px", borderRadius: 10 }}
            title="Send"
          >
            <SendIcon size={15} />
          </Button>
        </div>
      </div>
    </div>
  );
}
