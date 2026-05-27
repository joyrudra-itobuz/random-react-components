import { create } from "zustand";

type VideoState = {
  videos: string[];
  currentVideoIndex: number;

  nextVideo: () => void;
  previousVideo: () => void;

  // Video element
  videoElement: HTMLVideoElement | null;
  setVideoElement: (element: HTMLVideoElement | null) => void;

  // UI state
  isPlaying: boolean;
  setIsPlaying: (isPlaying: boolean) => void;

  progress: number;
  setProgress: (progress: number) => void;

  duration: number;
  setDuration: (duration: number) => void;

  currentTime: number;
  setCurrentTime: (currentTime: number) => void;

  // Actions
  play: () => Promise<void>;
  pause: () => void;
  togglePlay: () => Promise<void>;
  seek: (time: number) => void;
};

const useVideoControls = create<VideoState>((set, get) => ({
  videos: [
    "/video/Mountains_1.mp4",
    "/video/Mountains_2.mp4",
    "/video/Mountains_3.mp4",
  ],

  currentVideoIndex: 0,

  nextVideo: () =>
    set((state) => ({
      currentVideoIndex: (state.currentVideoIndex + 1) % state.videos.length,
    })),

  previousVideo: () =>
    set((state) => ({
      currentVideoIndex:
        (state.currentVideoIndex - 1 + state.videos.length) %
        state.videos.length,
    })),

  // video element
  videoElement: null,

  setVideoElement: (element) =>
    set({
      videoElement: element,
    }),

  // state
  isPlaying: false,

  setIsPlaying: (isPlaying) =>
    set({
      isPlaying,
    }),

  progress: 0,

  setProgress: (progress) =>
    set({
      progress,
    }),

  duration: 0,

  setDuration: (duration) =>
    set({
      duration,
    }),

  currentTime: 0,

  setCurrentTime: (currentTime) =>
    set({
      currentTime,
    }),

  // controls
  play: async () => {
    const video = get().videoElement;

    if (!video) return;

    await video.play();

    set({
      isPlaying: true,
    });
  },

  pause: () => {
    const video = get().videoElement;

    if (!video) return;

    video.pause();

    set({
      isPlaying: false,
    });
  },

  togglePlay: async () => {
    const { videoElement, isPlaying } = get();

    if (!videoElement) return;

    if (isPlaying) {
      videoElement.pause();

      set({
        isPlaying: false,
      });

      return;
    }

    await videoElement.play();

    set({
      isPlaying: true,
    });
  },

  seek: (time) => {
    const video = get().videoElement;

    if (!video) return;

    video.currentTime = time;

    set({
      currentTime: time,
    });
  },
}));

export default useVideoControls;
