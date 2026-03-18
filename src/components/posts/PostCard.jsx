import { useState } from "react";
import { useApp } from "../../context/AppContext";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import CommentSection from "../comments/CommentSection";
import { HeartIcon, CommentIcon, EditIcon, TrashIcon } from "../ui/Icons";
import { Textarea } from "../ui/Input";
import { COLORS, FONTS } from "../../styles/theme";
import { timeAgo, formatCount } from "../../utils/helpers";

export default function PostCard({ post }) {
  const { users, currentUser, likePost, unlikePost, updatePost, deletePost } = useApp();

  const [showComments, setShowComments]   = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editContent, setEditContent]     = useState(post.content);
  const [heartAnim, setHeartAnim]         = useState(false);

  const author  = users[post.userId];
  const liked   = post.likedBy?.includes(currentUser?.id);
  const isOwner = post.userId === currentUser?.id;

  const handleLike = () => {
    setHeartAnim(true);
    setTimeout(() => setHeartAnim(false), 400);
    liked ? unlikePost(post.id) : likePost(post.id);
  };

  const handleEdit = () => {
    updatePost(post.id, editContent.trim());
    setShowEditModal(false);
  };

  return (
    <>
      <article
        className="anim-fade-up"
        style={{
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 20,
          padding: 24,
          transition: "border-color .2s, transform .2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = COLORS.dim;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = COLORS.border;
        }}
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

          {/* Owner actions */}
          {isOwner && (
            <div style={{ display: "flex", gap: 4 }}>
              <IconAction title="Edit post" onClick={() => { setEditContent(post.content); setShowEditModal(true); }}>
                <EditIcon size={15} />
              </IconAction>
              <IconAction title="Delete post" onClick={() => deletePost(post.id)} danger>
                <TrashIcon size={15} />
              </IconAction>
            </div>
          )}
        </div>

        {/* Content */}
        <p style={{ fontSize: 15, lineHeight: 1.7, color: COLORS.text, marginBottom: 20 }}>
          {post.content}
        </p>

        {/* Image */}
        {post.imageUrl && (
          <img
            src={post.imageUrl}
            alt="post"
            style={{ width: "100%", borderRadius: 12, marginBottom: 20, objectFit: "cover", maxHeight: 320 }}
          />
        )}

        {/* Action bar */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          borderTop: `1px solid ${COLORS.border}`,
          paddingTop: 16,
        }}>
          {/* Like */}
          <button
            onClick={handleLike}
            title={liked ? "Unlike" : "Like"}
            style={{
              display: "flex", alignItems: "center", gap: 7,
              padding: "7px 14px", borderRadius: 10, border: "none",
              background: liked ? `${COLORS.pink}18` : "transparent",
              cursor: "pointer", transition: "all .2s",
              color: liked ? COLORS.pink : COLORS.muted,
              fontWeight: 600, fontSize: 14,
              fontFamily: "'DM Sans', sans-serif",
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = liked ? `${COLORS.pink}28` : COLORS.surface}
            onMouseLeave={(e) => e.currentTarget.style.background = liked ? `${COLORS.pink}18` : "transparent"}
          >
            <span style={{ animation: heartAnim ? "heartPop 0.4s ease" : "none" }}>
              <HeartIcon filled={liked} size={18} />
            </span>
            {formatCount(post.likes)}
          </button>

          {/* Comment */}
          <button
            onClick={() => setShowComments((v) => !v)}
            style={{
              display: "flex", alignItems: "center", gap: 7,
              padding: "7px 14px", borderRadius: 10, border: "none",
              background: showComments ? `${COLORS.accent}18` : "transparent",
              cursor: "pointer", transition: "all .2s",
              color: showComments ? COLORS.accentLight : COLORS.muted,
              fontWeight: 600, fontSize: 14,
              fontFamily: "'DM Sans', sans-serif",
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = showComments ? `${COLORS.accent}28` : COLORS.surface}
            onMouseLeave={(e) => e.currentTarget.style.background = showComments ? `${COLORS.accent}18` : "transparent"}
          >
            <CommentIcon size={18} color={showComments ? COLORS.accentLight : COLORS.muted} />
            {formatCount(post.comments?.length || 0)}
          </button>
        </div>

        {/* Comment section */}
        {showComments && (
          <div style={{ marginTop: 20, borderTop: `1px solid ${COLORS.border}`, paddingTop: 16 }}>
            <CommentSection post={post} />
          </div>
        )}
      </article>

      {/* Edit modal */}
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
          <Button variant="primary" onClick={handleEdit} disabled={!editContent.trim()}>Save Changes</Button>
        </div>
      </Modal>
    </>
  );
}

function IconAction({ children, onClick, title, danger }) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        width: 30, height: 30, border: "none", borderRadius: 8,
        background: "transparent", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: danger ? COLORS.red : COLORS.muted,
        transition: "all .15s",
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = danger ? `${COLORS.red}18` : COLORS.surface}
      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
    >
      {children}
    </button>
  );
}
