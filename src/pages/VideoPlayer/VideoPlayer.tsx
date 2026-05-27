import Controls from "../../ui/VideoPlayer/Controls/Controls";
import Video from "../../ui/VideoPlayer/Video/Video";

export default function VideoPlayer() {
  return (
    <div className="video-player h-screen w-screen flex flex-col items-center justify-center gap-4">
      <div className="max-w-3xl relative">
        <Video />
        <Controls />
      </div>
    </div>
  );
}
