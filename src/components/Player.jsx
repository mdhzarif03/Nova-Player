import { useEffect, useMemo, useRef, useState } from "react";

import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  SkipBack,
  SkipForward,
  ArrowLeft,
  ListVideo,
  Info,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

export default function Player({
  media,
  queue,
  playMedia,
  playNext,
  playPrevious,
  setView,
}) {
  const videoRef = useRef(null);

  const containerRef = useRef(null);

  const [playing, setPlaying] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);

  const [duration, setDuration] = useState(0);

  const [volume, setVolume] = useState(1);

  const [muted, setMuted] = useState(false);

  const [showQueue, setShowQueue] = useState(false);

  const [showInfo, setShowInfo] = useState(false);

  const [error, setError] = useState(null);

  const fileUrl = useMemo(() => {
    let normalized = media.path.replaceAll("\\", "/");

    normalized = encodeURI(normalized);

    return `file:///${normalized}`;
  }, [media.path]);

  /* ============================================================
     LOAD MEDIA
  ============================================================ */

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    setError(null);
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);

    video.load();
  }, [media.path]);

  /* ============================================================
     PLAY / PAUSE
  ============================================================ */

  function togglePlay() {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.paused) {
      video.play().catch(() => {
        setError("Nova couldn't play this file.");
      });
    } else {
      video.pause();
    }
  }

  /* ============================================================
     SEEK
  ============================================================ */

  function seek(seconds) {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.currentTime = Math.max(
      0,
      Math.min(video.duration || 0, video.currentTime + seconds),
    );
  }

  /* ============================================================
     VOLUME
  ============================================================ */

  function changeVolume(value) {
    const newVolume = Number(value);

    setVolume(newVolume);

    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }

    if (newVolume > 0) {
      setMuted(false);
    }
  }

  function toggleMute() {
    if (!videoRef.current) {
      return;
    }

    videoRef.current.muted = !videoRef.current.muted;

    setMuted(videoRef.current.muted);
  }

  /* ============================================================
     FULLSCREEN
  ============================================================ */

  async function fullscreen() {
    if (!document.fullscreenElement) {
      await containerRef.current?.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  }

  /* ============================================================
     KEYBOARD
  ============================================================ */

  useEffect(() => {
    function handleKey(event) {
      const target = event.target;

      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
        return;
      }

      switch (event.key.toLowerCase()) {
        case " ":
          event.preventDefault();

          togglePlay();

          break;

        case "arrowleft":
          seek(-5);

          break;

        case "arrowright":
          seek(5);

          break;

        case "m":
          toggleMute();

          break;

        case "f":
          fullscreen();

          break;

        case "n":
          playNext();

          break;

        case "p":
          playPrevious();

          break;

        case "escape":
          if (document.fullscreenElement) {
            document.exitFullscreen();
          }

          break;
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  });

  return (
    <section className="player-page">
      <div className="player" ref={containerRef} onDoubleClick={fullscreen}>
        <video
          ref={videoRef}
          src={fileUrl}
          className="video"
          playsInline
          onClick={togglePlay}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(event) =>
            setCurrentTime(event.currentTarget.currentTime)
          }
          onLoadedMetadata={(event) =>
            setDuration(event.currentTarget.duration)
          }
          onEnded={() => {
            setPlaying(false);
            playNext();
          }}
          onError={() => {
            setError(
              "This format isn't supported by Nova's current playback engine.",
            );
          }}
        />

        <div className="player-gradient" />

        {/* TOP */}

        <div className="player-top">
          <div className="player-top-left">
            <button className="player-icon" onClick={() => setView("home")}>
              <ArrowLeft size={20} />
            </button>

            <div className="player-title">{media.name}</div>
          </div>

          <div className="player-top-right">
            <button
              className="player-icon"
              onClick={() => setShowInfo((value) => !value)}
            >
              <Info size={19} />
            </button>

            <button
              className="player-icon"
              onClick={() => setShowQueue((value) => !value)}
            >
              <ListVideo size={20} />
            </button>
          </div>
        </div>

        {/* ERROR */}

        {error && (
          <div className="player-error">
            <AlertTriangle size={22} />

            <div>
              <strong>Playback problem</strong>

              <p>{error}</p>

              <small>
                Advanced codec support will be provided by Nova's native engine.
              </small>
            </div>

            <button onClick={() => setError(null)}>
              <X size={17} />
            </button>
          </div>
        )}

        {/* CONTROLS */}

        <div className="player-controls">
          <input
            className="timeline"
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={currentTime}
            onChange={(event) => {
              const value = Number(event.target.value);

              setCurrentTime(value);

              if (videoRef.current) {
                videoRef.current.currentTime = value;
              }
            }}
          />

          <div className="control-row">
            <div className="control-left">
              <button
                className="control-button"
                title="Previous"
                onClick={playPrevious}
              >
                <ChevronLeft size={20} />
              </button>

              <button
                className="control-button"
                title="Back 10 seconds"
                onClick={() => seek(-10)}
              >
                <SkipBack size={19} />
              </button>

              <button className="play-control" onClick={togglePlay}>
                {playing ? (
                  <Pause size={21} fill="currentColor" />
                ) : (
                  <Play size={21} fill="currentColor" />
                )}
              </button>

              <button
                className="control-button"
                title="Forward 10 seconds"
                onClick={() => seek(10)}
              >
                <SkipForward size={19} />
              </button>

              <button
                className="control-button"
                title="Next"
                onClick={playNext}
              >
                <ChevronRight size={20} />
              </button>

              <button className="control-button" onClick={toggleMute}>
                {muted || volume === 0 ? (
                  <VolumeX size={19} />
                ) : (
                  <Volume2 size={19} />
                )}
              </button>

              <input
                className="volume-slider"
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(event) => changeVolume(event.target.value)}
              />

              <span className="time">
                {formatTime(currentTime)}

                {" / "}

                {formatTime(duration)}
              </span>
            </div>

            <button className="control-button" onClick={fullscreen}>
              <Maximize size={19} />
            </button>
          </div>
        </div>

        {/* QUEUE */}

        {showQueue && (
          <aside className="queue-panel">
            <div className="queue-header">
              <div>
                <strong>Up Next</strong>

                <span>{queue.length} items</span>
              </div>

              <button onClick={() => setShowQueue(false)}>
                <X size={16} />
              </button>
            </div>

            {queue.map((item, index) => (
              <button
                key={item.path}
                className={`queue-item ${
                  item.path === media.path ? "selected" : ""
                }`}
                onClick={() => playMedia(item)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>

                <strong>{item.name}</strong>
              </button>
            ))}
          </aside>
        )}

        {/* INFO */}

        {showInfo && (
          <aside className="info-panel">
            <div className="queue-header">
              <strong>Media Information</strong>

              <button onClick={() => setShowInfo(false)}>
                <X size={16} />
              </button>
            </div>

            <InfoRow label="Name" value={media.name} />

            <InfoRow label="Path" value={media.path} />

            <InfoRow
              label="Type"
              value={media.extension || getExtension(media.name)}
            />
          </aside>
        )}
      </div>
    </section>
  );
}

/* ============================================================
   HELPERS
============================================================ */

function InfoRow({ label, value }) {
  return (
    <div className="info-row">
      <span>{label}</span>

      <strong>{value}</strong>
    </div>
  );
}

function getExtension(name) {
  const parts = name.split(".");

  if (parts.length < 2) {
    return "Unknown";
  }

  return "." + parts.pop().toLowerCase();
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) {
    return "00:00";
  }

  const hours = Math.floor(seconds / 3600);

  const minutes = Math.floor((seconds % 3600) / 60);

  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return [hours, minutes, secs]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");
  }

  return [minutes, secs]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}
