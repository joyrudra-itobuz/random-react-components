import { useState, useEffect, useCallback, useRef } from "react";
import clsx from "clsx";
import useVideoControls from "../../../context/videoPlayer/context.zustand";

// ── SVG Icons (YouTube's control-bar glyph set) ─────────────────────────────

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

const NextIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 6l8.5 6L6 18V6zm10 0h2v12h-2V6z" />
  </svg>
);

const VolumeHighIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8.5v7a4.49 4.49 0 002.5-3.5zM14 3.23v2.06a6.51 6.51 0 010 13.42v2.06A8.51 8.51 0 0014 3.23z" />
  </svg>
);

const VolumeLowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 9v6h4l5 5V4L7 9H3zm11.5 3A3.5 3.5 0 0013 8.7v6.6a3.48 3.48 0 001.5-3.3z" />
  </svg>
);

const VolumeMuteIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3l2.5-2.5 1.5 1.5L18 13.5l2.5 2.5-1.5 1.5L16.5 14z" />
  </svg>
);

const CaptionsIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM6 10h2v2H6v-2zm0 4h2v2H6v-2zm8-4h2v2h-2v-2zm0 4h2v2h-2v-2zm-4-4h6v2h-6v-2zm0 4h6v2h-6v-2z" />
  </svg>
);

const SettingsGearIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96a7.3 7.3 0 00-1.62-.94L14.4 2.81a.49.49 0 00-.48-.41h-3.84a.49.49 0 00-.47.41L9.25 5.35c-.59.24-1.13.56-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87a.49.49 0 00.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 00-.12-.61l-2.03-1.58zM12 15.6A3.6 3.6 0 1112 8.4a3.6 3.6 0 010 7.2z" />
  </svg>
);

const MiniplayerIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 7h-8v6h8V7zm2-4H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16.01H3V4.98h18v14.03z" />
  </svg>
);

const TheaterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H3V6h18v12zM6 9h12v6H6V9z" />
  </svg>
);

const FullscreenIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
  </svg>
);

const ExitFullscreenIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm8 10v-2h-3v2h5v-2h-2v3zm2-8V5h-5v3h2v3h3V8z" />
  </svg>
);

const ChevronLeftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.5 4.5L8 12l7.5 7.5 1.4-1.4L10.8 12l6.1-6.1z" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8.5 4.5L16 12l-7.5 7.5-1.4-1.4L13.2 12 7.1 5.9z" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 16.2l-3.5-3.5L4 14.2l5 5 11-11-1.5-1.5z" />
  </svg>
);

const SeekBackIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
    <path d="M11 18l-6-6 6-6v3.2c3.87 0 7 3.13 7 7s-3.13 7-7 7-7-3.13-7-7h2c0 2.76 2.24 5 5 5s5-2.24 5-5-2.24-5-5-5V18z" />
  </svg>
);

const SeekForwardIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
    <path d="M13 18l6-6-6-6v3.2c-3.87 0-7 3.13-7 7s3.13 7 7 7 7-3.13 7-7h-2c0 2.76-2.24 5-5 5s-5-2.24-5-5 2.24-5 5-5V18z" />
  </svg>
);

// ── Helpers ──────────────────────────────────────────────────────────────────

const PLAYBACK_RATES = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const RIPPLE_MS = 700;
const CENTER_FLASH_MS = 500;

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

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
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
    isTheaterMode,
    toggleTheaterMode,
    isCaptionsOn,
    toggleCaptions,
    isPipActive,
    togglePip,
    videoTitles,
    currentVideoIndex,
    areControlsVisible,
    wakeControls,
    hideControlsNow,
    error,
  } = useVideoControls();

  const title = videoTitles[currentVideoIndex];

  // ── Volume / speed / settings popovers ────────────────────────────────────
  const [showVolume, setShowVolume] = useState(false);
  const [settingsView, setSettingsView] = useState<
    "closed" | "root" | "speed" | "quality"
  >("closed");
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (settingsView === "closed") return;

    const handleOutside = (e: MouseEvent) => {
      if (!settingsRef.current?.contains(e.target as Node)) {
        setSettingsView("closed");
      }
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [settingsView]);

  // ── skip ───────────────────────────────────────────────────────────────────

  const skip = useCallback(
    (seconds: number) => {
      if (!videoElement) return;

      const newTime = clamp(videoElement.currentTime + seconds, 0, duration);
      seek(newTime);
    },
    [videoElement, duration, seek],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        seek((Number(e.key) / 10) * duration);
        return;
      }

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
        case "j":
          e.preventDefault();
          skip(-10);
          break;
        case "l":
          e.preventDefault();
          skip(10);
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
        case "t":
          e.preventDefault();
          toggleTheaterMode();
          break;
        case "i":
          e.preventDefault();
          togglePip();
          break;
        case "c":
          e.preventDefault();
          toggleCaptions();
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
      toggleTheaterMode,
      togglePip,
      toggleCaptions,
      toggleMute,
      nextVideo,
      previousVideo,
      seek,
      duration,
    ],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(Number(event.target.value));
  };

  // ── Progress bar: hover tooltip, click, and drag-to-scrub ─────────────────

  const progressRef = useRef<HTMLDivElement>(null);
  const [hoverRatio, setHoverRatio] = useState<number | null>(null);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const ratioFromEvent = (clientX: number) => {
    const rect = progressRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    return clamp((clientX - rect.left) / rect.width, 0, 1);
  };

  const handleProgressMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setHoverRatio(ratioFromEvent(e.clientX));
  };

  const handleProgressMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!duration) return;
    const ratio = ratioFromEvent(e.clientX);
    seek(ratio * duration);
    setIsScrubbing(true);
  };

  useEffect(() => {
    if (!isScrubbing) return;

    const handleMove = (e: MouseEvent) => {
      const ratio = ratioFromEvent(e.clientX);
      setHoverRatio(ratio);
      seek(ratio * duration);
    };
    const handleUp = () => setIsScrubbing(false);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [isScrubbing, duration, seek]);

  const bufferedRatio = (() => {
    if (!videoElement || !duration || videoElement.buffered.length === 0) {
      return 0;
    }
    return videoElement.buffered.end(videoElement.buffered.length - 1) / duration;
  })();

  const playedRatio = duration ? currentTime / duration : 0;

  // ── Click-to-toggle-play / double-click-to-seek zone ───────────────────────

  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [rippleSide, setRippleSide] = useState<"back" | "forward" | null>(
    null,
  );
  const [rippleKey, setRippleKey] = useState(0);
  const [centerFlash, setCenterFlash] = useState<"play" | "pause" | null>(
    null,
  );

  const flashCenter = (icon: "play" | "pause") => {
    setCenterFlash(icon);
    window.setTimeout(() => setCenterFlash(null), CENTER_FLASH_MS);
  };

  const triggerRipple = (side: "back" | "forward") => {
    setRippleSide(side);
    setRippleKey((k) => k + 1);
    window.setTimeout(() => setRippleSide(null), RIPPLE_MS);
  };

  const handleZoneClick = () => {
    if (clickTimerRef.current) return;
    clickTimerRef.current = setTimeout(() => {
      clickTimerRef.current = null;
      flashCenter(isPlaying ? "pause" : "play");
      togglePlay();
    }, 220);
  };

  const handleZoneDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
      clickTimerRef.current = null;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;

    if (ratio < 1 / 3) {
      skip(-10);
      triggerRipple("back");
    } else if (ratio > 2 / 3) {
      skip(10);
      triggerRipple("forward");
    } else {
      toggleFullscreen();
    }
  };

  useEffect(() => {
    return () => {
      if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    };
  }, []);

  const chromeVisible =
    areControlsVisible || settingsView !== "closed" || isScrubbing;

  const speedLabel = playbackRate === 1 ? "Normal" : `${playbackRate}x`;

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div
      className="absolute inset-0 size-full select-none text-white"
      style={{ fontFamily: "Roboto, Arial, sans-serif" }}
      onMouseMove={wakeControls}
      onMouseEnter={wakeControls}
      onMouseLeave={hideControlsNow}
    >
      {/* Click / double-click zone */}
      <div
        className="absolute inset-0 z-0 cursor-default"
        onClick={handleZoneClick}
        onDoubleClick={handleZoneDoubleClick}
      />

      {/* Seek ripple */}
      {rippleSide && (
        <div
          key={rippleKey}
          className={clsx(
            "pointer-events-none absolute top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-1",
            rippleSide === "back" ? "left-[12%]" : "right-[12%]",
          )}
        >
          <div className="animate-ripple-pop flex size-20 items-center justify-center rounded-full bg-white/20">
            {rippleSide === "back" ? <SeekBackIcon /> : <SeekForwardIcon />}
          </div>
          <span className="text-xs font-medium text-white">10 seconds</span>
        </div>
      )}

      {/* Center play/pause flash */}
      {centerFlash && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div className="animate-center-flash flex size-16 items-center justify-center rounded-full bg-black/60">
            <div className="size-7">
              {centerFlash === "play" ? <PlayIcon /> : <PauseIcon />}
            </div>
          </div>
        </div>
      )}

      {/* Top chrome: gradient + title */}
      <div
        className={clsx(
          "pointer-events-none absolute inset-x-0 top-0 z-10 px-4 pb-8 pt-3 transition-opacity duration-200",
          chromeVisible ? "opacity-100" : "opacity-0",
        )}
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)",
        }}
      >
        {error && (
          <div className="pointer-events-auto mb-2 w-fit rounded-sm bg-red-600/90 px-3 py-1.5 text-sm text-white">
            {error}
          </div>
        )}
        <p className="truncate text-base font-medium text-white/95">
          {title}
        </p>
      </div>

      {/* Bottom chrome: progress bar + control row */}
      <div
        className={clsx(
          "absolute inset-x-0 bottom-0 z-10 px-3 pb-1 pt-8 transition-opacity duration-200",
          chromeVisible
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 100%)",
        }}
      >
        {/* Progress bar */}
        <div
          ref={progressRef}
          className="group/progress relative flex h-4 w-full cursor-pointer items-center"
          onMouseMove={handleProgressMouseMove}
          onMouseLeave={() => !isScrubbing && setHoverRatio(null)}
          onMouseDown={handleProgressMouseDown}
        >
          {/* Hover time tooltip */}
          {hoverRatio !== null && duration > 0 && (
            <div
              className="pointer-events-none absolute bottom-5 -translate-x-1/2 rounded-sm bg-black/85 px-1.5 py-0.5 text-xs text-white"
              style={{ left: `${hoverRatio * 100}%` }}
            >
              {formatTime(hoverRatio * duration)}
            </div>
          )}

          {/* Track */}
          <div className="relative h-[3px] w-full overflow-visible rounded-full bg-white/25 transition-all duration-150 group-hover/progress:h-[5px]">
            {/* Buffered */}
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-white/40"
              style={{ width: `${bufferedRatio * 100}%` }}
            />
            {/* Played */}
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[#ff0000]"
              style={{ width: `${playedRatio * 100}%` }}
            />
            {/* Scrubber handle */}
            <div
              className={clsx(
                "absolute top-1/2 size-3 -translate-y-1/2 -translate-x-1/2 rounded-full bg-[#ff0000] opacity-0 transition-opacity duration-150 group-hover/progress:opacity-100",
                isScrubbing && "opacity-100",
              )}
              style={{ left: `${playedRatio * 100}%` }}
            />
          </div>
        </div>

        {/* Controls row */}
        <div className="flex w-full items-center justify-between pb-1 pt-1">
          {/* Left group */}
          <div className="flex items-center gap-1">
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="flex size-10 items-center justify-center rounded-sm text-white/90 transition hover:text-white"
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>

            <button
              onClick={() => nextVideo()}
              aria-label="Next video"
              className="flex size-10 items-center justify-center rounded-sm text-white/90 transition hover:text-white"
            >
              <NextIcon />
            </button>

            <div
              className="relative flex items-center"
              onMouseEnter={() => setShowVolume(true)}
              onMouseLeave={() => setShowVolume(false)}
            >
              <button
                onClick={toggleMute}
                aria-label={volume === 0 ? "Unmute" : "Mute"}
                className="flex size-10 items-center justify-center rounded-sm text-white/90 transition hover:text-white"
              >
                {volume === 0 ? (
                  <VolumeMuteIcon />
                ) : volume < 0.5 ? (
                  <VolumeLowIcon />
                ) : (
                  <VolumeHighIcon />
                )}
              </button>

              <div
                className={clsx(
                  "overflow-hidden transition-all duration-150",
                  showVolume ? "w-20 opacity-100" : "w-0 opacity-0",
                )}
              >
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={handleVolumeChange}
                  aria-label="Volume"
                  className="h-1 w-full cursor-pointer accent-[#ff0000]"
                />
              </div>
            </div>

            <span className="ml-1 select-text text-[13px] font-normal tabular-nums text-white/90">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          {/* Right group */}
          <div className="flex items-center gap-1">
            <button
              onClick={toggleCaptions}
              aria-label={isCaptionsOn ? "Turn off captions" : "Turn on captions"}
              aria-pressed={isCaptionsOn}
              className="relative flex size-10 flex-col items-center justify-center rounded-sm text-white/90 transition hover:text-white"
            >
              <CaptionsIcon />
              <span
                className={clsx(
                  "absolute bottom-1.5 h-[2px] w-4 rounded-full transition-colors",
                  isCaptionsOn ? "bg-[#ff0000]" : "bg-transparent",
                )}
              />
            </button>

            {/* Settings */}
            <div className="relative" ref={settingsRef}>
              <button
                onClick={() =>
                  setSettingsView((v) => (v === "closed" ? "root" : "closed"))
                }
                aria-label="Settings"
                aria-expanded={settingsView !== "closed"}
                className="flex size-10 items-center justify-center rounded-sm text-white/90 transition hover:text-white"
              >
                <SettingsGearIcon />
              </button>

              {settingsView !== "closed" && (
                <div className="absolute bottom-full right-0 mb-2 w-56 overflow-hidden rounded-sm bg-[#1c1c1c]/95 py-1 text-sm shadow-lg">
                  {settingsView === "root" && (
                    <>
                      <button
                        onClick={() => setSettingsView("speed")}
                        className="flex w-full items-center justify-between px-4 py-2.5 text-left transition hover:bg-white/10"
                      >
                        <span>Playback speed</span>
                        <span className="flex items-center gap-1 text-white/60">
                          {speedLabel}
                          <ChevronRightIcon />
                        </span>
                      </button>
                      <button
                        onClick={() => setSettingsView("quality")}
                        className="flex w-full items-center justify-between px-4 py-2.5 text-left transition hover:bg-white/10"
                      >
                        <span>Quality</span>
                        <span className="flex items-center gap-1 text-white/60">
                          1080p
                          <ChevronRightIcon />
                        </span>
                      </button>
                    </>
                  )}

                  {settingsView === "speed" && (
                    <>
                      <button
                        onClick={() => setSettingsView("root")}
                        className="flex w-full items-center gap-3 px-3 py-2.5 text-left font-medium transition hover:bg-white/10"
                      >
                        <ChevronLeftIcon />
                        Playback speed
                      </button>
                      <div className="max-h-64 overflow-y-auto">
                        {PLAYBACK_RATES.map((rate) => (
                          <button
                            key={rate}
                            onClick={() => {
                              setPlaybackRate(rate);
                              setSettingsView("closed");
                            }}
                            className="flex w-full items-center gap-3 px-4 py-2 text-left transition hover:bg-white/10"
                          >
                            <span className="flex size-4 items-center justify-center">
                              {playbackRate === rate && <CheckIcon />}
                            </span>
                            {rate === 1 ? "Normal" : `${rate}`}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {settingsView === "quality" && (
                    <>
                      <button
                        onClick={() => setSettingsView("root")}
                        className="flex w-full items-center gap-3 px-3 py-2.5 text-left font-medium transition hover:bg-white/10"
                      >
                        <ChevronLeftIcon />
                        Quality
                      </button>
                      <div className="flex w-full items-center gap-3 px-4 py-2 text-left text-white">
                        <span className="flex size-4 items-center justify-center">
                          <CheckIcon />
                        </span>
                        1080p
                      </div>
                      <p className="px-4 pb-1 pt-1 text-xs text-white/50">
                        Only one quality is available for this video.
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>

            <button
              onClick={togglePip}
              aria-label={isPipActive ? "Exit miniplayer" : "Miniplayer"}
              aria-pressed={isPipActive}
              className="flex size-10 items-center justify-center rounded-sm text-white/90 transition hover:text-white"
            >
              <MiniplayerIcon />
            </button>

            <button
              onClick={toggleTheaterMode}
              aria-label={isTheaterMode ? "Default view" : "Theater mode"}
              aria-pressed={isTheaterMode}
              className="flex size-10 items-center justify-center rounded-sm text-white/90 transition hover:text-white"
            >
              <TheaterIcon />
            </button>

            <button
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              className="flex size-10 items-center justify-center rounded-sm text-white/90 transition hover:text-white"
            >
              {isFullscreen ? <ExitFullscreenIcon /> : <FullscreenIcon />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
