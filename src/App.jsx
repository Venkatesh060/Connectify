import { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { injectGlobalStyles } from "./styles/global";
import { COLORS } from "./styles/theme";
import AuthScreen from "./components/auth/AuthScreen";
import Sidebar from "./components/layout/Sidebar";
import RightPanel from "./components/layout/RightPanel";
import FeedPage from "./pages/FeedPage";
import ExplorePage from "./pages/ExplorePage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfilePage from "./pages/ProfilePage";

injectGlobalStyles();

function Router() {
  const { currentUser, loading } = useApp();
  const [tab, setTab] = useState("feed");

  if (loading) return <Spinner />;
  if (!currentUser) return <AuthScreen />;

  const pages = { feed: <FeedPage />, explore: <ExplorePage />, notifs: <NotificationsPage />, profile: <ProfilePage /> };
  const showRight = ["feed", "explore"].includes(tab);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar tab={tab} setTab={setTab} />
      <main style={{ flex: 1, display: "flex", minWidth: 0 }}>
        <div style={{ flex: 1, minWidth: 0, maxWidth: showRight ? 680 : "100%" }}>
          {pages[tab] || pages.feed}
        </div>
        {showRight && <RightPanel setTab={setTab} />}
      </main>
    </div>
  );
}

function Spinner() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: COLORS.bg, gap: 20 }}>
      <div style={{ width: 44, height: 44, borderRadius: 14, background: "linear-gradient(135deg, #6c63ff, #f472b6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, color: "#fff" }}>C</span>
      </div>
      <div className="anim-spin" style={{ width: 24, height: 24, borderRadius: "50%", border: `3px solid ${COLORS.border}`, borderTopColor: COLORS.accent }} />
    </div>
  );
}

export default function App() {
  return <AppProvider><Router /></AppProvider>;
}
