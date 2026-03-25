import { useState, useEffect } from "react";
import { apiFetch } from "../context/AppContext";
import CreatePost from "../components/posts/CreatePost";
import PostCard from "../components/posts/PostCard";
import TopBar from "../components/layout/TopBar";
import { COLORS } from "../styles/theme";

// GET /api/posts  — owned by this page
export default function FeedPage() {
  const [posts,   setPosts]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch("/posts")
      .then(setPosts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <TopBar tab="feed" />
      <div style={{ flex: 1, padding: "24px 28px", display: "flex", flexDirection: "column", gap: 20 }}>
        {/* CreatePost prepends new post to list without re-fetching */}
        <CreatePost onPostCreated={(post) => setPosts((prev) => [post, ...prev])} />

        {loading ? (
          <FeedSkeleton />
        ) : posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: COLORS.muted }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🌌</div>
            <p style={{ fontWeight: 600, fontSize: 16, color: COLORS.text }}>Nothing here yet</p>
            <p style={{ fontSize: 14, marginTop: 6 }}>Be the first to post something!</p>
          </div>
        ) : (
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
        )}
      </div>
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
          <div style={{ height: 14, borderRadius: 6, background: COLORS.surface, width: "75%" }} />
        </div>
      ))}
    </div>
  );
}
