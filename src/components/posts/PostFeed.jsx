import { useState, useEffect } from "react";
import { apiFetch } from "../../context/AppContext";
import PostCard from "./PostCard";
import { COLORS } from "../../styles/theme";

// Uses: GET /api/posts  or  GET /api/posts/user/{userId}
export default function PostFeed({ filterUserId }) {
  const [posts,   setPosts]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  const fetchPosts = async () => {
    setLoading(true);
    setError("");
    try {
      const url = filterUserId ? `/posts/user/${filterUserId}` : "/posts";
      const data = await apiFetch(url);
      setPosts(data);
    } catch (err) {
      setError("Failed to load posts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPosts(); }, [filterUserId]);

  if (loading) return <FeedSkeleton />;
  if (error)   return <FeedMsg icon="⚠️" title="Couldn't load posts" subtitle={error} />;
  if (!posts.length) return <FeedMsg icon="🌌" title="Nothing here yet" subtitle={filterUserId ? "This user hasn't posted yet." : "Be the first to post something!"} />;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {posts.map((post, i) => (
        <div key={post.id} style={{ animationDelay: `${i * 50}ms` }}>
          <PostCard
            post={post}
            onPostUpdated={(updated) => setPosts((prev) => prev.map((p) => p.id === updated.id ? updated : p))}
            onPostDeleted={(id)      => setPosts((prev) => prev.filter((p) => p.id !== id))}
          />
        </div>
      ))}
    </div>
  );
}

// Exposed so FeedPage can prepend a newly created post
export function prependPost(setPosts, post) {
  setPosts((prev) => [post, ...prev]);
}

function FeedMsg({ icon, title, subtitle }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px", color: COLORS.muted }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>{icon}</div>
      <p style={{ fontWeight: 600, fontSize: 16, color: COLORS.text }}>{title}</p>
      <p style={{ fontSize: 14, marginTop: 6 }}>{subtitle}</p>
    </div>
  );
}

function FeedSkeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {[1, 2, 3].map((i) => (
        <div key={i} style={{ background: COLORS.card, borderRadius: 20, padding: 24, border: `1px solid ${COLORS.border}` }}>
          <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.surface }} />
            <div style={{ flex: 1 }}>
              <div style={{ width: "30%", height: 14, borderRadius: 6, background: COLORS.surface, marginBottom: 8 }} />
              <div style={{ width: "15%", height: 10, borderRadius: 6, background: COLORS.surface }} />
            </div>
          </div>
          <div style={{ height: 14, borderRadius: 6, background: COLORS.surface, marginBottom: 8 }} />
          <div style={{ height: 14, borderRadius: 6, background: COLORS.surface, width: "80%" }} />
        </div>
      ))}
    </div>
  );
}
