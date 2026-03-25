import { useState, useEffect } from "react";
import { useApp, apiFetch } from "../../context/AppContext";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import { SendIcon, TrashIcon } from "../ui/Icons";
import { COLORS } from "../../styles/theme";
import { timeAgo } from "../../utils/helpers";

// Uses:
//   GET    /api/posts/{postId}/comments
//   POST   /api/posts/{postId}/comments
//   DELETE /api/posts/{postId}/comments/{commentId}
export default function CommentSection({ postId }) {
  const { currentUser } = useApp();
  const [comments,   setComments]   = useState([]);
  const [text,       setText]       = useState("");
  const [loading,    setLoading]    = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // GET /api/posts/{postId}/comments
  useEffect(() => {
    apiFetch(`/posts/${postId}/comments`)
      .then(setComments)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [postId]);

  // POST /api/posts/{postId}/comments
  const handleSubmit = async () => {
    const trimmed = text.trim();
    if (!trimmed || submitting) return;
    setSubmitting(true);
    try {
      const comment = await apiFetch(`/posts/${postId}/comments`, {
        method: "POST",
        body: JSON.stringify({ content: trimmed }),
      });
      setComments((prev) => [...prev, comment]);
      setText("");
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // DELETE /api/posts/{postId}/comments/{commentId}
  const handleDelete = async (commentId) => {
    try {
      await apiFetch(`/posts/${postId}/comments/${commentId}`, { method: "DELETE" });
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      {/* Comment list */}
      {loading ? (
        <p style={{ color: COLORS.muted, fontSize: 13, padding: "8px 0" }}>Loading comments...</p>
      ) : comments.length === 0 ? (
        <p style={{ color: COLORS.muted, fontSize: 13, padding: "8px 0", fontStyle: "italic" }}>No comments yet. Be the first!</p>
      ) : (
        <div>
          {comments.map((c) => (
            <CommentRow key={c.id} comment={c} currentUser={currentUser} onDelete={() => handleDelete(c.id)} />
          ))}
        </div>
      )}

      {/* Add comment */}
      <div style={{ display: "flex", gap: 10, marginTop: 14, alignItems: "flex-start" }}>
        <Avatar user={currentUser} size={32} style={{ marginTop: 2 }} />
        <div style={{ flex: 1, display: "flex", gap: 8 }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSubmit(); } }}
            placeholder="Write a comment… (Enter to send)"
            rows={2}
            style={{
              flex: 1, background: COLORS.surface, border: `1.5px solid ${COLORS.border}`,
              borderRadius: 10, padding: "9px 12px", color: COLORS.text,
              fontSize: 13, outline: "none", resize: "none", lineHeight: 1.5, transition: "border-color .2s",
            }}
            onFocus={(e) => (e.target.style.borderColor = COLORS.accent)}
            onBlur={(e)  => (e.target.style.borderColor = COLORS.border)}
          />
          <Button variant="primary" onClick={handleSubmit} disabled={!text.trim() || submitting} size="sm"
            style={{ alignSelf: "flex-end", padding: "9px 12px", borderRadius: 10 }}>
            <SendIcon size={15} />
          </Button>
        </div>
      </div>
    </div>
  );
}

function CommentRow({ comment, currentUser, onDelete }) {
  const author  = comment.user;
  const isOwner = author?.id === currentUser?.id;

  return (
    <div className="anim-slide-left" style={{ display: "flex", gap: 10, padding: "12px 0", borderBottom: `1px solid ${COLORS.border}` }}>
      <Avatar user={author} size={32} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <span style={{ fontWeight: 600, fontSize: 13 }}>{author?.username || "Unknown"}</span>
          <span style={{ color: COLORS.muted, fontSize: 12 }}>{timeAgo(comment.createdAt)}</span>
        </div>
        <p style={{ fontSize: 13, lineHeight: 1.6, color: COLORS.text, opacity: 0.9 }}>{comment.content}</p>
      </div>
      {isOwner && (
        <button onClick={onDelete} title="Delete comment" style={{
          width: 28, height: 28, border: "none", borderRadius: 6, background: "transparent",
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          color: COLORS.muted, alignSelf: "flex-start", transition: "all .15s",
        }}
          onMouseEnter={(e) => { e.currentTarget.style.background = `${COLORS.red}18`; e.currentTarget.style.color = COLORS.red; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = COLORS.muted; }}
        >
          <TrashIcon size={14} />
        </button>
      )}
    </div>
  );
}
