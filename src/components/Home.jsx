import { Play, FolderOpen, Film, Music, Tv } from "lucide-react";

import MediaCard from "./MediaCard";

export default function Home({ openFile, openFolder, recent, playMedia }) {
  return (
    <section className="home">
      <section className="hero">
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="hero-badge">NOVA MEDIA PLAYER</div>

          <h1>
            Your media.
            <br />
            <span>Beautifully simple.</span>
          </h1>

          <p>
            A modern, powerful media player designed to make your entire media
            collection effortless.
          </p>

          <div className="hero-buttons">
            <button className="primary-button" onClick={openFile}>
              <Play size={18} fill="currentColor" />
              Open Media
            </button>

            <button className="secondary-button" onClick={openFolder}>
              <FolderOpen size={18} />
              Open Folder
            </button>
          </div>
        </div>
      </section>

      {recent.length > 0 && (
        <section className="content-section">
          <div className="section-heading">
            <div>
              <h2>Continue Watching</h2>

              <p>Recently opened media</p>
            </div>
          </div>

          <div className="media-grid">
            {recent.slice(0, 5).map((media) => (
              <MediaCard key={media.path} media={media} onPlay={playMedia} />
            ))}
          </div>
        </section>
      )}

      <section className="content-section">
        <div className="section-heading">
          <div>
            <h2>Explore</h2>

            <p>Everything in one place</p>
          </div>
        </div>

        <div className="category-grid">
          <CategoryCard
            icon={<Film />}
            title="Movies"
            description="Your movie collection"
          />

          <CategoryCard
            icon={<Tv />}
            title="TV Shows"
            description="Series and episodes"
          />

          <CategoryCard
            icon={<Music />}
            title="Music"
            description="Your audio collection"
          />
        </div>
      </section>
    </section>
  );
}

function CategoryCard({ icon, title, description }) {
  return (
    <div className="category-card">
      <div className="category-icon">{icon}</div>

      <div>
        <h3>{title}</h3>

        <p>{description}</p>
      </div>
    </div>
  );
}
