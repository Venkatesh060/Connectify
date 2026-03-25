import { useState } from "react";
import { useApp, apiFetch } from "../../context/AppContext";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import CommentSection from "../comments/CommentSection";
import { HeartIcon, CommentIcon, EditIcon, TrashIcon } from "../ui/Icons";
import { Textarea } from "../ui/Input";
import { COLORS, FONTS } from "../../styles/theme";
import { timeAgo, formatCount } from "../../utils/helpers";

// Endpoints used in this component:
//   GET    /api/posts/:id              → refresh post after edit
//   PUT    /api/posts/:id              → update post content
//   DELETE /api/posts/:id              → delete post
//   POST   /api/posts/:id/like         → like post
//   POST   /api/posts/:id/unlike       → unlike post
export default function PostCard({ post, onPostUpdated, onPostDeleted }) {
  const { currentUser } = useApp();

  const [showComments,  setShowComments]  = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editContent,   setEditContent]  = useState(post.content);
  const [heartAnim,     setHeartAnim]    = useState(false);
  const [saving,        setSaving]       = useState(false);

  // Optimistic like state — avoids waiting for server round-trip
  const [liked,     setLiked]     = useState(post.likedBy?.includes(currentUser?.id) ?? false);
  const [likeCount, setLikeCount] = useState(post.likes ?? 0);

  const author  = post.user;
  const isOwner = author?.id === currentUser?.id;

  // POST /api/posts/:id/like  or  POST /api/posts/:id/unlike
  const handleLike = async () => {
    setHeartAnim(true);
    setTimeout(() => setHeartAnim(false), 400);
    const wasLiked = liked;
    // Optimistic update — UI responds instantly
    setLiked(!wasLiked);
    setLikeCount((c) => wasLiked ? c - 1 : c + 1);
    try {
      await apiFetch(`/posts/${post.id}/${wasLiked ? "unlike" : "like"}`, { method: "POST" });
    } catch {
      // Revert on failure
      setLiked(wasLiked);
      setLikeCount((c) => wasLiked ? c + 1 : c - 1);
    }
  };

  // PUT /api/posts/:id  →  then GET /api/posts/:id to get fresh data
  const handleEdit = async () => {
    if (!editContent.trim()) return;
    setSaving(true);
    try {
      // Update content
      await apiFetch(`/posts/${post.id}`, {
        method: "PUT",
        body: JSON.stringify({ content: editContent.trim() }),
      });
      // GET /api/posts/:id — fetch the refreshed post so all fields are in sync
      const refreshed = await apiFetch(`/posts/${post.id}`);
      setShowEditModal(false);
      onPostUpdated?.(refreshed);
    } catch (err) {
      alert(err.message || "Failed to update post.");
    } finally {
      setSaving(false);
    }
  };

  // DELETE /api/posts/:id
  const handleDelete = async () => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await apiFetch(`/posts/${post.id}`, { method: "DELETE" });
      onPostDeleted?.(post.id);
    } catch (err) {
      alert(err.message || "Failed to delete post.");
    }
  };

  return (
    <>
      <article
        className="anim-fade-up"
        style={{
          background: COLORS.card, border: `1px solid ${COLORS.border}`,
          borderRadius: 20, padding: 24, transition: "border-color .2s",
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = COLORS.dim}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = COLORS.border}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 16 }}>
          <Avatar user={author} size={44} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 15, fontFamily: FONTS.display }}>
              {author?.username || "Unknown"}
            </div>
            <div style={{ color: COLORS.muted, fontSize: 12, marginTop: 2 }}>
              {timeAgo(post.createdAt)}
            </div>
          </div>
          {isOwner && (
            <div style={{ display: "flex", gap: 4 }}>
              <IconBtn title="Edit post" onClick={() => { setEditContent(post.content); setShowEditModal(true); }}>
                <EditIcon size={15} />
              </IconBtn>
              <IconBtn title="Delete post" onClick={handleDelete} danger>
                <TrashIcon size={15} />
              </IconBtn>
            </div>
          )}
        </div>

        {/* Content */}
        <p style={{ fontSize: 15, lineHeight: 1.7, color: COLORS.text, marginBottom: 20 }}>
          {post.content}
        </p>

        {post.imageUrl && (
          <img
            src={post.imageUrl} alt="post attachment"
            style={{ width: "100%", borderRadius: 12, marginBottom: 20, objectFit: "cover", maxHeight: 320 }}
          />
        )}

        {/* Like + Comment action bar */}
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          borderTop: `1px solid ${COLORS.border}`, paddingTop: 16,
        }}>
          {/* Like button */}
          <ActionBtn
            active={liked}
            activeColor={COLORS.pink}
            onClick={handleLike}
            title={liked ? "Unlike" : "Like"}
          >
            <span style={{ animation: heartAnim ? "heartPop 0.4s ease" : "none", display: "flex" }}>
              <HeartIcon filled={liked} size={18} />
            </span>
            {formatCount(likeCount)}
          </ActionBtn>

          {/* Comment toggle button */}
          <ActionBtn
            active={showComments}
            activeColor={COLORS.accentLight}
            onClick={() => setShowComments((v) => !v)}
            title="Comments"
          >
            <CommentIcon size={18} color={showComments ? COLORS.accentLight : COLORS.muted} />
            {formatCount(post.commentsCount ?? 0)}
          </ActionBtn>
        </div>

        {/* Comment section — loads GET /api/posts/:id/comments when opened */}
        {showComments && (
          <div style={{ marginTop: 20, borderTop: `1px solid ${COLORS.border}`, paddingTop: 16 }}>
            <CommentSection postId={post.id} />
          </div>
        )}
      </article>

      {/* Edit post modal */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Post">
        <Textarea
          label="Content"
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
          rows={5}
          placeholder="What's on your mind?"
        />
        <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
          <Button variant="ghost" onClick={() => setShowEditModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleEdit} disabled={!editContent.trim() || saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </Modal>
    </>
  );
}

function ActionBtn({ children, active, activeColor, onClick, title }) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        display: "flex", alignItems: "center", gap: 7,
        padding: "7px 14px", borderRadius: 10, border: "none",
        background: active ? `${activeColor}18` : "transparent",
        cursor: "pointer", transition: "all .2s",
        color: active ? activeColor : COLORS.muted,
        fontWeight: 600, fontSize: 14, fontFamily: "'DM Sans', sans-serif",
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = active ? `${activeColor}28` : COLORS.surface}
      onMouseLeave={(e) => e.currentTarget.style.background = active ? `${activeColor}18` : "transparent"}
    >
      {children}
    </button>
  );
}

function IconBtn({ children, onClick, title, danger }) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        width: 30, height: 30, border: "none", borderRadius: 8,
        background: "transparent", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: danger ? COLORS.red : COLORS.muted, transition: "all .15s",
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = danger ? `${COLORS.red}18` : COLORS.surface}
      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
    >
      {children}
    </button>
  );
}
