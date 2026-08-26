import { Play, Film } from "lucide-react";

export default function MediaCard({ media, onPlay }) {
  return (
    <button className="media-card" onClick={() => onPlay(media)}>
      <div className="media-thumbnail">
        <Film size={30} />

        <div className="media-play">
          <Play size={17} fill="currentColor" />
        </div>
      </div>

      <div className="media-info">
        <div className="media-name">{media.name}</div>

        <div className="media-type">Local media</div>
      </div>
    </button>
  );
}
