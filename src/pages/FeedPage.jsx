import CreatePost from "../components/posts/CreatePost";
import PostFeed from "../components/posts/PostFeed";
import TopBar from "../components/layout/TopBar";

export default function FeedPage() {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <TopBar tab="feed" />
      <div style={{ flex: 1, padding: "24px 28px", display: "flex", flexDirection: "column", gap: 20 }}>
        <CreatePost />
        <PostFeed />
      </div>
    </div>
  );
}
