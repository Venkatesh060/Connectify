import { useApp } from "../../context/AppContext";
import PostCard from "./PostCard";
import { COLORS } from "../../styles/theme";

export default function PostFeed({ filterUserId }) {
  const { posts } = useApp();

  const sorted = Object.values(posts)
    .filter((p) => (filterUserId ? p.userId === filterUserId : true))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (sorted.length === 0) {
    return (
      <div style={{
        textAlign: "center",
        padding: "60px 20px",
        color: COLORS.muted,
      }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>🌌</div>
        <p style={{ fontWeight: 600, fontSize: 16 }}>Nothing here yet</p>
        <p style={{ fontSize: 14, marginTop: 6 }}>
          {filterUserId ? "This user hasn't posted yet." : "Be the first to post something!"}
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {sorted.map((post, i) => (
        <div key={post.id} style={{ animationDelay: `${i * 60}ms` }}>
          <PostCard post={post} />
        </div>
      ))}
    </div>
  );
}
