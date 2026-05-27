import useVideoControls from "../../../context/videoPlayer/context.zustand";

function formatTime(seconds: number) {
  if (!seconds || Number.isNaN(seconds)) {
    return "0:00";
  }

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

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
  } = useVideoControls();

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    seek(Number(event.target.value));
  };

  const skip = (seconds: number) => {
    if (!videoElement) return;

    const newTime = videoElement.currentTime + seconds;

    seek(newTime);
  };

  return (
    <div className="w-full max-w-3xl rounded-xl bg-neutral-900 p-4 text-white absolute bottom-0">
      {/* Progress */}
      <div className="mb-3">
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className="h-1 w-full cursor-pointer"
        />

        <div className="mt-1 flex justify-between text-xs text-neutral-400">
          <span>{formatTime(currentTime)}</span>

          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        {/* Previous Video */}
        <button
          onClick={previousVideo}
          className="rounded-lg bg-neutral-800 px-4 py-2 transition hover:bg-neutral-700"
        >
          ⏮
        </button>

        {/* Back 10s */}
        <button
          onClick={() => skip(-10)}
          className="rounded-lg bg-neutral-800 px-4 py-2 transition hover:bg-neutral-700"
        >
          -10s
        </button>

        {/* Play Pause */}
        <button
          onClick={togglePlay}
          className="rounded-xl bg-white px-6 py-2 font-semibold text-black transition hover:scale-105"
        >
          {isPlaying ? "Pause" : "Play"}
        </button>

        {/* Forward 10s */}
        <button
          onClick={() => skip(10)}
          className="rounded-lg bg-neutral-800 px-4 py-2 transition hover:bg-neutral-700"
        >
          +10s
        </button>

        {/* Next Video */}
        <button
          onClick={nextVideo}
          className="rounded-lg bg-neutral-800 px-4 py-2 transition hover:bg-neutral-700"
        >
          ⏭
        </button>
      </div>
    </div>
  );
}
