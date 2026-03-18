import { useState } from "react";
import { useApp } from "../context/AppContext";
import TopBar from "../components/layout/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import PostFeed from "../components/posts/PostFeed";
import ProfileStats from "../components/profile/ProfileStats";
import EditProfileModal from "../components/profile/EditProfileModal";
import { EditIcon } from "../components/ui/Icons";
import { COLORS, FONTS } from "../styles/theme";

export default function ProfilePage() {
  const { currentUser, posts } = useApp();
  const [editOpen, setEditOpen] = useState(false);

  const userPosts = Object.values(posts).filter((p) => p.userId === currentUser?.id);

  return (
    <>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar tab="profile" />

        <div style={{ flex: 1, padding: "24px 28px" }}>
          {/* Profile card */}
          <div style={{
            background: COLORS.card,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 20,
            overflow: "hidden",
            marginBottom: 24,
          }}>
            {/* Banner */}
            <div style={{
              height: 100,
              background: `linear-gradient(135deg, ${COLORS.accent}44, ${COLORS.pink}44)`,
              position: "relative",
            }}>
              <div style={{
                position: "absolute",
                inset: 0,
                backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.015) 20px, rgba(255,255,255,0.015) 40px)",
              }} />
            </div>

            {/* Info section */}
            <div style={{ padding: "0 24px 24px" }}>
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 16, marginTop: -28 }}>
                <Avatar user={currentUser} size={72} style={{ border: `3px solid ${COLORS.card}` }} />
                <Button variant="ghost" size="sm" onClick={() => setEditOpen(true)} style={{ gap: 6 }}>
                  <EditIcon size={14} />
                  Edit Profile
                </Button>
              </div>

              <div style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 22 }}>
                {currentUser?.username}
              </div>
              <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 3 }}>
                {currentUser?.email}
              </div>
              {currentUser?.bio && (
                <p style={{ marginTop: 12, fontSize: 15, lineHeight: 1.65, maxWidth: 520, color: COLORS.text, opacity: 0.85 }}>
                  {currentUser.bio}
                </p>
              )}

              {/* Stats */}
              <div style={{
                marginTop: 20,
                background: COLORS.surface,
                borderRadius: 14,
                border: `1px solid ${COLORS.border}`,
                overflow: "hidden",
              }}>
                <ProfileStats
                  posts={userPosts.length}
                  followers={currentUser?.followers?.length || 0}
                  following={currentUser?.following?.length || 0}
                />
              </div>
            </div>
          </div>

          {/* User's posts */}
          <h3 style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 17, marginBottom: 18 }}>
            Your Posts
          </h3>
          <PostFeed filterUserId={currentUser?.id} />
        </div>
      </div>

      <EditProfileModal isOpen={editOpen} onClose={() => setEditOpen(false)} />
    </>
  );
}
