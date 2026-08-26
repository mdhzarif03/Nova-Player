import { useEffect, useRef, useState } from "react";

import {
  Play,
  Pause,
  Volume2,
  Maximize,
  Settings,
  SkipBack,
  SkipForward,
} from "lucide-react";

export default function Player({ file }) {
  const videoRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const fileUrl = `file://${file.replaceAll("\\", "/")}`;

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    video.load();

    video
      .play()
      .then(() => {
        setPlaying(true);
      })
      .catch(() => {
        setPlaying(false);
      });
  }, [file]);

  function togglePlay() {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  function updateProgress() {
    const video = videoRef.current;

    if (!video) return;

    setProgress(video.currentTime);
  }

  function seek(value) {
    const video = videoRef.current;

    if (!video) return;

    video.currentTime = Number(value);
    setProgress(Number(value));
  }

  function changeVolume(value) {
    const video = videoRef.current;

    if (!video) return;

    const newVolume = Number(value);

    video.volume = newVolume;

    setVolume(newVolume);
  }

  function skip(seconds) {
    const video = videoRef.current;

    if (!video) return;

    video.currentTime += seconds;
  }

  function fullscreen() {
    const player = document.querySelector(".player-container");

    if (!document.fullscreenElement) {
      player.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }

  return (
    <div className="player-page">
      <div className="player-container">
        <video
          ref={videoRef}
          className="video"
          src={fileUrl}
          onTimeUpdate={updateProgress}
          onLoadedMetadata={() => setDuration(videoRef.current.duration)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onClick={togglePlay}
        />

        <div className="player-overlay">
          <div className="video-title">{file.split("\\").pop()}</div>

          <div className="controls">
            <input
              className="progress"
              type="range"
              min="0"
              max={duration || 0}
              value={progress}
              onChange={(e) => seek(e.target.value)}
            />

            <div className="control-row">
              <div className="control-left">
                <button onClick={() => skip(-10)}>
                  <SkipBack />
                </button>

                <button className="play-button" onClick={togglePlay}>
                  {playing ? <Pause /> : <Play />}
                </button>

                <button onClick={() => skip(10)}>
                  <SkipForward />
                </button>

                <Volume2 />

                <input
                  className="volume"
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => changeVolume(e.target.value)}
                />
              </div>

              <div className="control-right">
                <button>
                  <Settings />
                </button>

                <button onClick={fullscreen}>
                  <Maximize />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
