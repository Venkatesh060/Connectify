import { useApp } from "../../context/AppContext";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import { NotifDot } from "../ui/Badge";
import { HomeIcon, ExploreIcon, BellIcon, UserIcon, LogoutIcon } from "../ui/Icons";
import { COLORS } from "../../styles/theme";

const NAV_ITEMS = [
  { key: "feed",    label: "Home",          Icon: HomeIcon },
  { key: "explore", label: "Explore",       Icon: ExploreIcon },
  { key: "notifs",  label: "Notifications", Icon: BellIcon, notif: true },
  { key: "profile", label: "Profile",       Icon: UserIcon },
];

export default function Sidebar({ tab, setTab }) {
  const { currentUser, unreadCount, logout } = useApp();

  return (
    <aside style={{
      width: 250,
      flexShrink: 0,
      background: COLORS.surface,
      borderRight: `1px solid ${COLORS.border}`,
      display: "flex",
      flexDirection: "column",
      padding: "24px 14px",
      height: "100vh",
      position: "sticky",
      top: 0,
      overflow: "auto",
    }}>
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 10px", marginBottom: 36 }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10,
          background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.pink})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 16, color: "#fff" }}>C</span>
        </div>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 19, letterSpacing: "-0.5px" }}>
          Connectify
        </span>
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
        {NAV_ITEMS.map(({ key, label, Icon, notif }) => {
          const active = tab === key;
          const badge  = notif ? unreadCount : 0;
          return (
            <NavItem
              key={key}
              label={label}
              Icon={Icon}
              active={active}
              badge={badge}
              onClick={() => setTab(key)}
            />
          );
        })}
      </nav>

      {/* User footer */}
      <div style={{
        borderTop: `1px solid ${COLORS.border}`,
        paddingTop: 16,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 10px" }}>
          <Avatar user={currentUser} size={38} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {currentUser?.username}
            </div>
            <div style={{ color: COLORS.muted, fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {currentUser?.email}
            </div>
          </div>
        </div>
        <Button variant="ghost" fullWidth onClick={logout} size="sm" style={{ justifyContent: "flex-start", gap: 10, paddingLeft: 14 }}>
          <LogoutIcon size={16} />
          Log Out
        </Button>
      </div>
    </aside>
  );
}

function NavItem({ label, Icon, active, badge, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 13,
        padding: "12px 14px",
        borderRadius: 12,
        border: "none",
        cursor: "pointer",
        background: active ? `${COLORS.accent}22` : "transparent",
        color: active ? COLORS.accentLight : COLORS.muted,
        fontWeight: active ? 600 : 400,
        fontSize: 15,
        textAlign: "left",
        transition: "all .2s",
        position: "relative",
        width: "100%",
        fontFamily: "'DM Sans', sans-serif",
      }}
      onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = COLORS.card; }}
      onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
    >
      <div style={{ position: "relative", flexShrink: 0 }}>
        <Icon size={20} color={active ? COLORS.accentLight : COLORS.muted} />
        {badge > 0 && <NotifDot count={badge} />}
      </div>
      {label}
      {active && (
        <div style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: COLORS.accent }} />
      )}
    </button>
  );
}
