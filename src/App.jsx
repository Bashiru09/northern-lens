import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import VideoModal from "./components/VideoModal";
import Explore from "./pages/Explore";
import Discover from "./pages/Discover";
import Record from "./pages/Record";
import Saved from "./pages/Saved";
import Profile from "./pages/Profile";

export default function App() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();
  return <div className="app-shell">
    <Sidebar />
    {mobileNavOpen && <div className="mobile-nav-backdrop" onClick={() => setMobileNavOpen(false)}><div onClick={e => e.stopPropagation()}><Sidebar /></div></div>}
    <main className="main-shell">
      <Topbar onMenu={() => setMobileNavOpen(true)} />
      <div className="route-view" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Explore onOpenVideo={setSelectedVideo} />} />
          <Route path="/discover" element={<Discover onOpenVideo={setSelectedVideo} />} />
          <Route path="/record" element={<Record />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Explore onOpenVideo={setSelectedVideo} />} />
        </Routes>
      </div>
      <footer className="app-footer"><span>© 2026 Northern Lens</span><span>See beyond the headlines.</span><span>Sample content · Prototype</span></footer>
    </main>
    <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
  </div>;
}