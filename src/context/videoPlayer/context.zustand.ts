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

  // Volume
  volume: number;
  setVolume: (volume: number) => void;
  toggleMute: () => void;

  // Playback rate
  playbackRate: number;
  setPlaybackRate: (rate: number) => void;

  // Fullscreen
  isFullscreen: boolean;
  setIsFullscreen: (isFullscreen: boolean) => void;
  toggleFullscreen: () => void;

  // Buffered
  buffered: number;
  setBuffered: (buffered: number) => void;

  // Error
  error: string | null;
  setError: (error: string | null) => void;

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

  // Volume
  volume: 1,

  setVolume: (volume) => {
    const video = get().videoElement;

    if (!video) return;

    video.volume = volume;

    set({ volume });
  },

  toggleMute: () => {
    const { videoElement, volume } = get();

    if (!videoElement) return;

    const newVolume = volume > 0 ? 0 : 1;

    videoElement.volume = newVolume;

    set({ volume: newVolume });
  },

  // Playback rate
  playbackRate: 1,

  setPlaybackRate: (rate) => {
    const video = get().videoElement;

    if (!video) return;

    video.playbackRate = rate;

    set({ playbackRate: rate });
  },

  // Fullscreen
  isFullscreen: false,

  setIsFullscreen: (isFullscreen) => set({ isFullscreen }),

  toggleFullscreen: () => {
    const { videoElement, isFullscreen } = get();

    if (!videoElement) return;

    if (!isFullscreen) {
      if (videoElement.requestFullscreen) {
        videoElement.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }

    set({ isFullscreen: !isFullscreen });
  },

  // Buffered
  buffered: 0,

  setBuffered: (buffered) => set({ buffered }),

  // Error
  error: null,

  setError: (error) => set({ error }),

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
