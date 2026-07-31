import { useCallback, useEffect, useRef, useState } from "react";
import useVideoControls from "../../../context/videoPlayer/context.zustand";

const AUTOPLAY_SECONDS = 5;

export default function Video() {
  const {
    videos,
    videoTitles,
    videoCaptions,
    currentVideoIndex,
    nextVideo,
    setVideoElement,
    setCurrentTime,
    setDuration,
    setProgress,
    setIsPlaying,
    setIsPipActive,
    isCaptionsOn,
  } = useVideoControls();

  const trackRef = useRef<HTMLTrackElement>(null);
  // Which video index the end screen belongs to; only rendered while it
  // still matches the active video, so switching videos clears it for free.
  const [endScreenIndex, setEndScreenIndex] = useState<number | null>(null);
  const [countdown, setCountdown] = useState(AUTOPLAY_SECONDS);
  const countdownTimerRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );

  const nextIndex = (currentVideoIndex + 1) % videos.length;
  const showEndScreen = endScreenIndex === currentVideoIndex;

  // Stable identity so React doesn't tear down and reattach the ref (and
  // re-run setVideoElement) on every render.
  const setVideoRef = useCallback(
    (el: HTMLVideoElement | null) => {
      setVideoElement(el);
      if (el) {
        el.onenterpictureinpicture = () => setIsPipActive(true);
        el.onleavepictureinpicture = () => setIsPipActive(false);
      }
    },
    [setVideoElement, setIsPipActive],
  );

  // Keep the caption track's on/off state in sync with the CC toggle.
  useEffect(() => {
    const track = trackRef.current?.track;
    if (!track) return;
    track.mode = isCaptionsOn ? "showing" : "hidden";
  }, [isCaptionsOn, currentVideoIndex]);

  // Clear any running countdown when the active video changes or unmounts.
  useEffect(() => {
    return () => {
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    };
  }, [currentVideoIndex]);

  const startAutoplayCountdown = () => {
    setEndScreenIndex(currentVideoIndex);
    setCountdown(AUTOPLAY_SECONDS);

    countdownTimerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
          nextVideo();
          return AUTOPLAY_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelAutoplay = () => {
    if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    setEndScreenIndex(null);
  };

  const playNow = () => {
    if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    nextVideo();
  };

  return (
    <div className="video relative aspect-video w-full overflow-clip bg-black">
      <video
        ref={setVideoRef}
        className="size-full object-contain"
        src={videos[currentVideoIndex]}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
        }}
        onTimeUpdate={(e) => {
          const video = e.currentTarget;

          setCurrentTime(video.currentTime);
          setProgress((video.currentTime / video.duration) * 100);
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={startAutoplayCountdown}
      >
        <track
          ref={trackRef}
          kind="captions"
          srcLang="en"
          label="English"
          src={videoCaptions[currentVideoIndex]}
          default={isCaptionsOn}
        />
      </video>

      {/* Up next / autoplay end screen */}
      {showEndScreen && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <div className="flex w-[280px] flex-col items-center gap-3 text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-neutral-300">
              Up next
            </p>
            <button
              onClick={playNow}
              className="group relative aspect-video w-full overflow-hidden bg-neutral-800"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="white"
                  className="opacity-90 transition group-hover:opacity-100"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <svg
                className="absolute inset-0 size-full -rotate-90"
                viewBox="0 0 36 36"
              >
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="2"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeDasharray={2 * Math.PI * 16}
                  strokeDashoffset={
                    2 * Math.PI * 16 * (1 - countdown / AUTOPLAY_SECONDS)
                  }
                  style={{ transition: "stroke-dashoffset 1s linear" }}
                />
              </svg>
            </button>
            <p className="text-sm font-medium text-white">
              {videoTitles[nextIndex]}
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={cancelAutoplay}
                className="rounded-sm border border-neutral-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={playNow}
                className="rounded-sm bg-white px-3 py-1.5 text-xs font-medium text-black transition hover:bg-neutral-200"
              >
                Play now ({countdown})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
