import { X, MapPin, Eye, Heart, Share2, Clock3 } from "lucide-react";
import { useState } from "react";

export default function VideoModal({ video, onClose }) {
  const [liked, setLiked] = useState(false);
  if (!video) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="video-modal" role="dialog" aria-modal="true" aria-label="Video details">
        <button className="modal-close icon-button" onClick={onClose}><X size={20} /></button>
        <div className="modal-media"><img src={video.image} alt="" /><div className="modal-play"><span>Demo preview</span></div></div>
        <div className="modal-body">
          <span className="eyebrow">{video.category}</span>
          <h2>{video.title}</h2>
          <p>{video.description}</p>
          <div className="modal-info"><span><MapPin size={15} />{video.location}</span><span><Clock3 size={15} />{video.time}</span><span><Eye size={15} />{video.views} views</span></div>
          <div className="modal-actions">
            <button className={`secondary-button ${liked ? "liked" : ""}`} onClick={() => setLiked(!liked)}><Heart size={16} fill={liked ? "currentColor" : "none"} /> {liked ? "Liked" : "Like"}</button>
            <button className="secondary-button" onClick={() => navigator.clipboard?.writeText(window.location.href)}><Share2 size={16} /> Share</button>
          </div>
          <p className="demo-disclaimer">Illustrative demo content. This is not a verified recording from the stated location.</p>
        </div>
      </section>
    </div>
  );
}