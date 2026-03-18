import { useApp } from "../context/AppContext";
import TopBar from "../components/layout/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { HeartIcon, CommentIcon, UserIcon } from "../components/ui/Icons";
import { COLORS, FONTS } from "../styles/theme";
import { timeAgo } from "../utils/helpers";

const TYPE_CONFIG = {
  like:    { Icon: HeartIcon,   color: COLORS.pink,        label: "liked your post" },
  comment: { Icon: CommentIcon, color: COLORS.accentLight,  label: "commented on your post" },
  follow:  { Icon: UserIcon,    color: COLORS.green,        label: "started following you" },
};

export default function NotificationsPage() {
  const { notifications, users, markAllRead } = useApp();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <TopBar
        tab="notifs"
        rightSlot={
          unread > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllRead}>
              Mark all read
            </Button>
          )
        }
      />

      <div style={{ flex: 1, padding: "24px 28px" }}>
        {notifications.length === 0 ? (
          <Empty />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 3, maxWidth: 600 }}>
            {notifications.map((n, i) => (
              <NotifRow key={n.id} notif={n} users={users} delay={i * 40} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function NotifRow({ notif, users, delay }) {
  const cfg    = TYPE_CONFIG[notif.type] || TYPE_CONFIG.like;
  const from   = users[notif.fromUserId];
  const { Icon, color, label } = cfg;

  return (
    <div
      className="anim-slide-left"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 16px",
        borderRadius: 14,
        background: notif.read ? "transparent" : `${color}0a`,
        border: `1px solid ${notif.read ? COLORS.border : `${color}22`}`,
        transition: "background .2s",
        animationDelay: `${delay}ms`,
      }}
    >
      {/* Icon badge */}
      <div style={{
        width: 36, height: 36, borderRadius: "50%",
        background: `${color}18`,
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0,
      }}>
        <Icon size={16} color={color} />
      </div>

      <Avatar user={from} size={38} />

      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 14, lineHeight: 1.5 }}>
          <span style={{ fontWeight: 700 }}>{from?.username || "Someone"}</span>
          {" "}
          <span style={{ color: COLORS.muted }}>{label}</span>
        </p>
        <span style={{ color: COLORS.muted, fontSize: 12 }}>{timeAgo(notif.createdAt)}</span>
      </div>

      {!notif.read && (
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
      )}
    </div>
  );
}

function Empty() {
  return (
    <div style={{ textAlign: "center", padding: "80px 20px", color: COLORS.muted }}>
      <div style={{ fontSize: 48, marginBottom: 14 }}>🔔</div>
      <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 18 }}>All caught up!</p>
      <p style={{ fontSize: 14, marginTop: 8 }}>New notifications will appear here.</p>
    </div>
  );
}
