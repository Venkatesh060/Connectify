import { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { injectGlobalStyles } from "./styles/global";
import AuthScreen from "./components/auth/AuthScreen";
import Sidebar from "./components/layout/Sidebar";
import RightPanel from "./components/layout/RightPanel";
import FeedPage from "./pages/FeedPage";
import ExplorePage from "./pages/ExplorePage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfilePage from "./pages/ProfilePage";

injectGlobalStyles();

function Router() {
  const { currentUser } = useApp();
  const [tab, setTab] = useState("feed");

  if (!currentUser) return <AuthScreen />;

  const pages = {
    feed:    <FeedPage />,
    explore: <ExplorePage />,
    notifs:  <NotificationsPage />,
    profile: <ProfilePage />,
  };

  const showRightPanel = ["feed", "explore"].includes(tab);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar tab={tab} setTab={setTab} />

      <main style={{ flex: 1, display: "flex", minWidth: 0 }}>
        <div style={{ flex: 1, minWidth: 0, maxWidth: showRightPanel ? 680 : "100%" }}>
          {pages[tab] || pages.feed}
        </div>

        {showRightPanel && <RightPanel setTab={setTab} />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
