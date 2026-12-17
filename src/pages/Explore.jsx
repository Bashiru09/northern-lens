import { useState } from "react";
import { ArrowUpRight, MapPin, Radio, Sparkles } from "lucide-react";
import MapView from "../components/MapView";
import VideoCard from "../components/VideoCard";
import { videos } from "../data/videos";

export default function Explore({ onOpenVideo }) {
  const [location, setLocation] = useState(null);
  return <div className="page-content explore-page">
    <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line" /> THE GROUND-LEVEL VIEW</div><h1>See beyond<br /><em>the headlines.</em></h1><p>Discover the places, people and everyday realities shaping Northern Ghana.</p></div><div className="welcome-stat"><span className="stat-icon"><Radio size={16} /></span><span><strong>Across the North</strong><small>One community at a time</small></span></div></section>
    <section className="map-section"><div className="section-heading"><div><span className="eyebrow">EXPLORE THE REGION</span><h2>Stories on the map<span className="lime-period">.</span></h2></div><span className="map-hint"><span className="live-pulse" /> Select a marker to explore</span></div><MapView onSelectLocation={setLocation} /><div className="map-footnote"><span><MapPin size={13} /> {location ? `${location.name} · ${location.region}` : "Northern Ghana"}</span><span>Sample locations · Not live reports</span></div></section>
    <section className="stories-section"><div className="section-heading"><div><span className="eyebrow">FROM THE COMMUNITY</span><h2>On the ground<span className="lime-period">.</span></h2><p>First-hand perspectives from places across the region.</p></div><a className="text-link" href="/discover">Explore all stories <ArrowUpRight size={15} /></a></div><div className="video-grid">{videos.slice(0,3).map((video, i) => <VideoCard key={video.id} video={video} onOpen={onOpenVideo} featured={i === 0} />)}</div></section>
    <section className="contribute-banner"><div className="contribute-orb"><Sparkles size={22} /></div><div><span className="eyebrow">YOUR COMMUNITY MATTERS</span><h2>Be the eyes on the ground.</h2><p>Show what is happening where you are. Every perspective adds another piece to the picture.</p></div><a href="/record" className="lime-button">Document a place <ArrowUpRight size={17} /></a></section>
  </div>;
}