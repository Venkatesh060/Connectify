import { useApp } from "../../context/AppContext";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import { TrashIcon } from "../ui/Icons";
import { COLORS } from "../../styles/theme";
import { timeAgo } from "../../utils/helpers";

export default function CommentItem({ comment, postId }) {
  const { users, currentUser, deleteComment } = useApp();
  const author  = users[comment.userId];
  const isOwner = comment.userId === currentUser?.id;

  return (
    <div className="anim-slide-left" style={{
      display: "flex",
      gap: 10,
      padding: "12px 0",
      borderBottom: `1px solid ${COLORS.border}`,
    }}>
      <Avatar user={author} size={32} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
          <span style={{ fontWeight: 600, fontSize: 13 }}>{author?.username || "Unknown"}</span>
          <span style={{ color: COLORS.muted, fontSize: 12 }}>{timeAgo(comment.createdAt)}</span>
        </div>
        <p style={{ fontSize: 13, lineHeight: 1.6, color: COLORS.text, opacity: 0.9 }}>
          {comment.content}
        </p>
      </div>
      {isOwner && (
        <Button
          variant="icon"
          size="sm"
          onClick={() => deleteComment(postId, comment.id)}
          title="Delete comment"
          style={{ alignSelf: "flex-start", padding: 4, borderRadius: 6 }}
        >
          <TrashIcon size={14} color={COLORS.muted} />
        </Button>
      )}
    </div>
  );
}
