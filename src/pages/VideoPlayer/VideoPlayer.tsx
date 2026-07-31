import clsx from "clsx";
import Controls from "../../ui/VideoPlayer/Controls/Controls";
import Video from "../../ui/VideoPlayer/Video/Video";
import useVideoControls from "../../context/videoPlayer/context.zustand";

export default function VideoPlayer() {
  const { isTheaterMode } = useVideoControls();

  return (
    <div className="video-player flex h-screen w-screen items-center justify-center bg-black">
      <div
        className={clsx(
          "relative w-full transition-[max-width] duration-300",
          isTheaterMode ? "max-w-[1600px]" : "max-w-5xl",
        )}
      >
        <Video />
        <Controls />
      </div>
    </div>
  );
}
