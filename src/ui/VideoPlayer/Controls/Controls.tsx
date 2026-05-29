import { useState, useEffect, useCallback, useRef } from "react";
import useVideoControls from "../../../context/videoPlayer/context.zustand";

// ── SVG Icons ────────────────────────────────────────────────────────────────

const PlayIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const PauseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
  </svg>
);

const PrevIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
  </svg>
);

const NextIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 18l8.5-6L6 6v12zm10-12v12h2V6z" />
  </svg>
);

const Back10Icon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
    <text x="12" y="15.5" textAnchor="middle" fontSize="7" fill="currentColor">
      10
    </text>
  </svg>
);

const Forward10Icon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 5V1l5 5-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8z" />
    <text x="12" y="15.5" textAnchor="middle" fontSize="7" fill="currentColor">
      10
    </text>
  </svg>
);

const VolumeHighIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8.5v7a4.49 4.49 0 002.5-3.5zM14 3.23v2.06a6.51 6.51 0 010 13.42v2.06A8.51 8.51 0 0014 3.23z" />
  </svg>
);

const VolumeMuteIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3l2.5-2.5 1.5 1.5L18 13.5l2.5 2.5-1.5 1.5L16.5 14zM14 3.23v2.06a6.51 6.51 0 010 13.42v2.06A8.51 8.51 0 0014 3.23z" />
  </svg>
);

const FullscreenIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
  </svg>
);

const ExitFullscreenIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm8 10v-2h-3v2h5v-2h-2v3zm2-8V5h-5v3h2v3h3V8z" />
  </svg>
);

// ── Helpers ──────────────────────────────────────────────────────────────────

const PLAYBACK_RATES = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

function formatTime(seconds: number) {
  if (!seconds || Number.isNaN(seconds)) return "0:00";

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);

  if (h > 0) {
    return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }

  return `${m}:${s.toString().padStart(2, "0")}`;
}

// ── Component ────────────────────────────────────────────────────────────────

export default function Controls() {
  const {
    isPlaying,
    togglePlay,
    currentTime,
    duration,
    seek,
    nextVideo,
    previousVideo,
    videoElement,
    volume,
    setVolume,
    toggleMute,
    playbackRate,
    setPlaybackRate,
    isFullscreen,
    toggleFullscreen,
    error,
  } = useVideoControls();

  const [isHovering, setIsHovering] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [showSpeed, setShowSpeed] = useState(false);
  const [muted, setMuted] = useState(false);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── skip (must be before handleKeyDown to avoid circular deps) ───────────

  const skip = useCallback(
    (seconds: number) => {
      if (!videoElement) return;

      const newTime = Math.max(
        0,
        Math.min(duration, videoElement.currentTime + seconds),
      );
      seek(newTime);
    },
    [videoElement, duration, seek],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      switch (e.key) {
        case " ":
        case "k":
          e.preventDefault();
          togglePlay();
          break;
        case "ArrowLeft":
          e.preventDefault();
          skip(-5);
          break;
        case "ArrowRight":
          e.preventDefault();
          skip(5);
          break;
        case "ArrowUp":
          e.preventDefault();
          setVolume(Math.min(1, volume + 0.1));
          break;
        case "ArrowDown":
          e.preventDefault();
          setVolume(Math.max(0, volume - 0.1));
          break;
        case "f":
          e.preventDefault();
          toggleFullscreen();
          break;
        case "m":
          e.preventDefault();
          toggleMute();
          break;
        case "n":
          e.preventDefault();
          nextVideo();
          break;
        case "p":
          e.preventDefault();
          previousVideo();
          break;
      }
    },
    [
      togglePlay,
      skip,
      volume,
      setVolume,
      toggleFullscreen,
      toggleMute,
      nextVideo,
      previousVideo,
    ],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // ── Handlers ─────────────────────────────────────────────────────────────

  const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMuted(Number(event.target.value) === 0);
    setVolume(Number(event.target.value));
  };

  const cycleSpeed = () => {
    const idx = PLAYBACK_RATES.indexOf(playbackRate);
    const next = PLAYBACK_RATES[(idx + 1) % PLAYBACK_RATES.length];
    setPlaybackRate(next);
  };

  // ── Buffered fraction ────────────────────────────────────────────────────

  const bufferedPercent =
    duration > 0 && videoElement?.buffered
      ? (videoElement.buffered.end(0) / duration) * 100
      : 0;

  // ── Progress bar click support ───────────────────────────────────────────

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width),
    );
    seek(ratio * duration);
  };

  // ── Hover auto-hide ──────────────────────────────────────────────────────

  const scheduleHide = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setIsHovering(false), 2500);
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
    scheduleHide();
  };

  const handleMouseMove = () => {
    if (isHovering) scheduleHide();
  };

  // ── Cleanup ──────────────────────────────────────────────────────────────

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <div
      className="relative w-full max-w-3xl rounded-xl bg-neutral-900/95 text-white"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
    >
      {/* Error banner */}
      {error && (
        <div className="mx-4 mt-3 rounded-lg bg-red-500/20 px-3 py-2 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Progress */}
      <div
        className="group/progress relative mx-4 mt-3 cursor-pointer"
        onClick={handleProgressClick}
      >
        {/* Track background */}
        <div className="relative h-1.5 rounded-full bg-neutral-700">
          {/* Buffered */}
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-neutral-500/40"
            style={{ width: `${bufferedPercent}%` }}
          />
          {/* Fill */}
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-blue-500"
            style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
          />
          {/* Thumb */}
          <div
            className="absolute -top-0.5 h-4 w-4 -translate-x-1/2 rounded-full bg-white shadow opacity-0 transition-opacity group-hover/progress:opacity-100"
            style={{ left: `${(currentTime / (duration || 1)) * 100}%` }}
          />
        </div>

        <div className="mt-1 flex justify-between text-xs text-neutral-400">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-4 pb-3 pt-1">
        {/* Left: navigation + play */}
        <div className="flex items-center gap-1">
          <button
            onClick={previousVideo}
            aria-label="Previous video"
            className="rounded-lg p-2 text-neutral-300 transition hover:bg-neutral-700 hover:text-white"
          >
            <PrevIcon />
          </button>

          <button
            onClick={() => skip(-10)}
            aria-label="Back 10 seconds"
            className="rounded-lg p-2 text-neutral-300 transition hover:bg-neutral-700 hover:text-white"
          >
            <Back10Icon />
          </button>

          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="rounded-xl bg-white px-5 py-2 font-semibold text-black transition hover:scale-105"
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>

          <button
            onClick={() => skip(10)}
            aria-label="Forward 10 seconds"
            className="rounded-lg p-2 text-neutral-300 transition hover:bg-neutral-700 hover:text-white"
          >
            <Forward10Icon />
          </button>

          <button
            onClick={nextVideo}
            aria-label="Next video"
            className="rounded-lg p-2 text-neutral-300 transition hover:bg-neutral-700 hover:text-white"
          >
            <NextIcon />
          </button>
        </div>

        {/* Right: volume + speed + fullscreen */}
        <div className="flex items-center gap-1">
          {/* Volume */}
          <div
            className="relative flex items-center gap-1"
            onMouseEnter={() => setShowVolume(true)}
            onMouseLeave={() => setShowVolume(false)}
          >
            <button
              onClick={toggleMute}
              aria-label={muted || volume === 0 ? "Unmute" : "Mute"}
              className="rounded-lg p-2 text-neutral-300 transition hover:bg-neutral-700 hover:text-white"
            >
              {muted || volume === 0 ? <VolumeMuteIcon /> : <VolumeHighIcon />}
            </button>

            <div
              className={`overflow-hidden transition-all duration-200 ${
                showVolume ? "w-20 opacity-100" : "w-0 opacity-0"
              }`}
            >
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={muted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Volume"
                className="h-1 w-full cursor-pointer accent-blue-500"
              />
            </div>
          </div>

          {/* Playback speed */}
          <div className="relative">
            <button
              onClick={cycleSpeed}
              onMouseEnter={() => setShowSpeed(true)}
              onMouseLeave={() => setShowSpeed(false)}
              aria-label={`Playback speed: ${playbackRate}x`}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-neutral-300 transition hover:bg-neutral-700 hover:text-white"
            >
              {playbackRate}x
            </button>

            <div
              className={`absolute right-0 top-full mt-1 flex flex-col rounded-lg bg-neutral-800 shadow-lg transition-all duration-200 ${
                showSpeed
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0"
              }`}
            >
              {PLAYBACK_RATES.map((rate) => (
                <button
                  key={rate}
                  onClick={() => {
                    setPlaybackRate(rate);
                    setShowSpeed(false);
                  }}
                  className={`px-4 py-1.5 text-xs transition hover:bg-neutral-700 ${
                    playbackRate === rate ? "text-blue-400" : "text-neutral-300"
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="rounded-lg p-2 text-neutral-300 transition hover:bg-neutral-700 hover:text-white"
          >
            {isFullscreen ? <ExitFullscreenIcon /> : <FullscreenIcon />}
          </button>
        </div>
      </div>
    </div>
  );
}
