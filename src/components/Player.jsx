import { useEffect, useRef, useState } from "react";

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
} from "lucide-react";

export default function Player({ media, queue, playMedia, setView }) {
  const videoRef = useRef(null);

  const containerRef = useRef(null);

  const [playing, setPlaying] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);

  const [duration, setDuration] = useState(0);

  const [volume, setVolume] = useState(1);

  const [muted, setMuted] = useState(false);

  const [showQueue, setShowQueue] = useState(false);

  const fileUrl = `file://${media.path
    .replaceAll("\\", "/")
    .replaceAll("#", "%23")
    .replaceAll("?", "%3F")}`;

  /*
  |--------------------------------------------------------------------------
  | Load media
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.load();

    setCurrentTime(0);
    setPlaying(false);
  }, [media.path]);

  /*
  |--------------------------------------------------------------------------
  | Play
  |--------------------------------------------------------------------------
  */

  function togglePlay() {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  /*
  |--------------------------------------------------------------------------
  | Seek
  |--------------------------------------------------------------------------
  */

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

  /*
  |--------------------------------------------------------------------------
  | Volume
  |--------------------------------------------------------------------------
  */

  function changeVolume(value) {
    const newVolume = Number(value);

    setVolume(newVolume);

    const video = videoRef.current;

    if (video) {
      video.volume = newVolume;
    }

    if (newVolume > 0) {
      setMuted(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | Mute
  |--------------------------------------------------------------------------
  */

  function toggleMute() {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.muted = !video.muted;

    setMuted(video.muted);
  }

  /*
  |--------------------------------------------------------------------------
  | Fullscreen
  |--------------------------------------------------------------------------
  */

  async function fullscreen() {
    if (!document.fullscreenElement) {
      await containerRef.current?.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  }

  /*
  |--------------------------------------------------------------------------
  | Keyboard controls
  |--------------------------------------------------------------------------
  */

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
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  });

  return (
    <section className="player-page">
      <div className="player" ref={containerRef}>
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
        />

        <div className="player-gradient" />

        <div className="player-top">
          <button className="player-icon" onClick={() => setView("home")}>
            <ArrowLeft size={20} />
          </button>

          <div className="player-title">{media.name}</div>

          <button
            className="player-icon"
            onClick={() => setShowQueue((value) => !value)}
          >
            <ListVideo size={20} />
          </button>
        </div>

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
              <button className="control-button" onClick={() => seek(-10)}>
                <SkipBack size={19} />
              </button>

              <button className="play-control" onClick={togglePlay}>
                {playing ? (
                  <Pause size={21} fill="currentColor" />
                ) : (
                  <Play size={21} fill="currentColor" />
                )}
              </button>

              <button className="control-button" onClick={() => seek(10)}>
                <SkipForward size={19} />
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

        {showQueue && (
          <aside className="queue-panel">
            <div className="queue-title">Up Next</div>

            {queue.map((item, index) => (
              <button
                key={item.path}
                className={`queue-item ${
                  item.path === media.path ? "selected" : ""
                }`}
                onClick={() => playMedia(item)}
              >
                <span>{index + 1}</span>

                <strong>{item.name}</strong>
              </button>
            ))}
          </aside>
        )}
      </div>
    </section>
  );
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
