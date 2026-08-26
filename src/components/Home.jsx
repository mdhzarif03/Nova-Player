import { Play, FolderOpen, Film, Music, Tv } from "lucide-react";

export default function Home({ openFile, setView }) {
  return (
    <section className="home">
      <div className="hero">
        <div>
          <div className="eyebrow">YOUR MEDIA. YOUR WAY.</div>

          <h1>Welcome to Nova.</h1>

          <p>
            A modern media player built for people who want their media to just
            work.
          </p>

          <div className="hero-actions">
            <button className="primary-button" onClick={openFile}>
              <Play size={18} />
              Open Media
            </button>

            <button className="secondary-button">
              <FolderOpen size={18} />
              Open Folder
            </button>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <div>
            <h2>Explore</h2>
            <p>Your media categories</p>
          </div>
        </div>

        <div className="category-grid">
          <Category
            icon={<Film />}
            title="Movies"
            subtitle="Your movie collection"
          />

          <Category
            icon={<Tv />}
            title="TV Shows"
            subtitle="Series and episodes"
          />

          <Category
            icon={<Music />}
            title="Music"
            subtitle="Your audio library"
          />
        </div>
      </div>
    </section>
  );
}

function Category({ icon, title, subtitle }) {
  return (
    <div className="category-card">
      <div className="category-icon">{icon}</div>

      <div>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}
