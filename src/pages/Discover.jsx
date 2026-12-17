import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import VideoCard from "../components/VideoCard";
import { videos, categories } from "../data/videos";

export default function Discover({ onOpenVideo }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => videos.filter(v => (filter === "All" || v.category === filter) && `${v.title} ${v.location}`.toLowerCase().includes(query.toLowerCase())), [filter, query]);
  return <div className="page-content"><div className="page-intro"><span className="eyebrow">COMMUNITY STORIES</span><h1>Discover what’s <em>out there.</em></h1><p>Browse visual observations from communities across Northern Ghana.</p></div><div className="discover-tools"><label className="discover-search"><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search stories or locations..." /></label><button className="filter-button"><SlidersHorizontal size={16} /> Filters</button></div><div className="filter-row">{categories.map(c => <button key={c} className={`filter-chip ${filter === c ? "selected" : ""}`} onClick={() => setFilter(c)}>{c}</button>)}</div><div className="video-grid discover-grid">{filtered.map(v => <VideoCard key={v.id} video={v} onOpen={onOpenVideo} />)}</div>{filtered.length === 0 && <div className="empty-state">No stories match that search yet.</div>}</div>;
}