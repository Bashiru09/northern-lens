import { MapPin, Play, Heart, Eye, Bookmark } from "lucide-react";
import { useState } from "react";

export default function VideoCard({ video, onOpen, featured = false }) {
  const [saved, setSaved] = useState(false);
  return (
    <article className={`video-card ${featured ? "video-card-featured" : ""}`}>
      <button className="video-image-button" onClick={() => onOpen(video)} aria-label={`Open ${video.title}`}>
        <img src={video.image} alt="" className="video-image" />
        <span className="image-shade" />
        <span className="play-chip"><Play size={15} fill="currentColor" /></span>
        <span className="video-category">{video.category}</span>
        <span className="image-time">{video.time}</span>
      </button>
      <div className="video-card-content">
        <div className="video-card-heading">
          <button className="video-title" onClick={() => onOpen(video)}>{video.title}</button>
          <button className={`icon-button save-button ${saved ? "is-saved" : ""}`} onClick={() => setSaved(!saved)} aria-label="Save video"><Bookmark size={17} fill={saved ? "currentColor" : "none"} /></button>
        </div>
        <div className="video-meta"><MapPin size={13} /><span>{video.location}</span></div>
        <div className="video-footer"><span><Eye size={13} /> {video.views} views</span><span>{video.distance}</span></div>
      </div>
    </article>
  );
}