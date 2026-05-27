import { useEffect } from "react";
import useVideoControls from "../../../context/videoPlayer/context.zustand";

export default function Video() {
  const {
    videos,
    currentVideoIndex,
    setVideoElement,
    setCurrentTime,
    setDuration,
    setProgress,
    setIsPlaying,
    videoElement,
    currentTime,
    duration,
    isPlaying,
    progress,
  } = useVideoControls();

  useEffect(() => {
    console.log(
      videos,
      currentVideoIndex,
      videoElement,
      currentTime,
      duration,
      isPlaying,
      progress,
    );
  }, [currentVideoIndex]);

  return (
    <div className="video w-full">
      <video
        ref={setVideoElement}
        className="rounded-xl"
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
      />
    </div>
  );
}
