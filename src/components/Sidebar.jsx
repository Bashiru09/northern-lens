import { NavLink } from "react-router-dom";
import { Aperture, Compass, Map, Plus, Bookmark, UserRound, Settings, CircleHelp } from "lucide-react";

const links = [
  { to: "/", label: "Explore", icon: Map },
  { to: "/discover", label: "Discover", icon: Compass },
  { to: "/record", label: "Record a place", icon: Plus },
  { to: "/saved", label: "Saved", icon: Bookmark },
  { to: "/profile", label: "Profile", icon: UserRound }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand"><span className="brand-mark"><Aperture size={20} /></span><span>northern<span className="brand-light">lens</span></span></NavLink>
      <div className="sidebar-caption">YOUR SPACE</div>
      <nav className="side-nav">
        {links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `side-link ${isActive ? "active" : ""}`}><Icon size={18} /><span>{label}</span>{label === "Record a place" && <span className="new-dot" />}</NavLink>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-caption">MORE</div>
        <a className="side-link" href="#guidelines"><CircleHelp size={18} /><span>Community guidelines</span></a>
        <a className="side-link" href="#settings"><Settings size={18} /><span>Settings</span></a>
        <div className="sidebar-user"><div className="avatar">NL</div><div><strong>Guest explorer</strong><span>Preview account</span></div><span className="online-dot" /></div>
      </div>
    </aside>
  );
}