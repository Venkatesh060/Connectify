import { COLORS, FONTS } from "../../styles/theme";

const PAGE_TITLES = {
  feed:    { title: "Home",          subtitle: "Your personalized feed" },
  explore: { title: "Explore",       subtitle: "Discover new people & posts" },
  notifs:  { title: "Notifications", subtitle: "Your recent activity" },
  profile: { title: "Profile",       subtitle: "Your account" },
};

export default function TopBar({ tab, rightSlot }) {
  const info = PAGE_TITLES[tab] || { title: tab, subtitle: "" };

  return (
    <header style={{
      borderBottom: `1px solid ${COLORS.border}`,
      padding: "18px 28px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: `${COLORS.surface}cc`,
      backdropFilter: "blur(16px)",
      position: "sticky",
      top: 0,
      zIndex: 50,
    }}>
      <div>
        <h1 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 20, letterSpacing: "-0.3px" }}>
          {info.title}
        </h1>
        <p style={{ color: COLORS.muted, fontSize: 13, marginTop: 2 }}>{info.subtitle}</p>
      </div>
      {rightSlot && <div>{rightSlot}</div>}
    </header>
  );
}
