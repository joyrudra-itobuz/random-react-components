import { create } from "zustand";

const CONTROLS_AUTO_HIDE_MS = 2500;
let hideControlsTimer: ReturnType<typeof setTimeout> | null = null;

type VideoState = {
  videos: string[];
  videoTitles: string[];
  videoCaptions: string[];
  currentVideoIndex: number;

  nextVideo: () => void;
  previousVideo: () => void;

  // Video element
  videoElement: HTMLVideoElement | null;
  setVideoElement: (element: HTMLVideoElement | null) => void;

  // UI state
  isPlaying: boolean;
  setIsPlaying: (isPlaying: boolean) => void;

  // Chrome (controls overlay) auto-hide
  areControlsVisible: boolean;
  wakeControls: () => void;
  hideControlsNow: () => void;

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

  // Theater mode
  isTheaterMode: boolean;
  toggleTheaterMode: () => void;

  // Captions
  isCaptionsOn: boolean;
  toggleCaptions: () => void;

  // Picture-in-picture
  isPipActive: boolean;
  setIsPipActive: (isPipActive: boolean) => void;
  togglePip: () => void;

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

  videoTitles: [
    "Sunrise Over the Northern Ridgeline",
    "Snowfall Across the High Peaks",
    "Pine Valley in the Morning Mist",
  ],

  videoCaptions: [
    "/video/Mountains_1.vtt",
    "/video/Mountains_2.vtt",
    "/video/Mountains_3.vtt",
  ],

  currentVideoIndex: 0,

  // Chrome (controls overlay) auto-hide
  areControlsVisible: true,

  wakeControls: () => {
    if (hideControlsTimer) clearTimeout(hideControlsTimer);
    set({ areControlsVisible: true });
    if (get().isPlaying) {
      hideControlsTimer = setTimeout(
        () => set({ areControlsVisible: false }),
        CONTROLS_AUTO_HIDE_MS,
      );
    }
  },

  hideControlsNow: () => {
    if (hideControlsTimer) clearTimeout(hideControlsTimer);
    if (get().isPlaying) set({ areControlsVisible: false });
  },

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

  setIsPlaying: (isPlaying) => {
    if (hideControlsTimer) clearTimeout(hideControlsTimer);

    if (isPlaying) {
      hideControlsTimer = setTimeout(
        () => set({ areControlsVisible: false }),
        CONTROLS_AUTO_HIDE_MS,
      );
      set({ isPlaying });
    } else {
      set({ isPlaying, areControlsVisible: true });
    }
  },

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

  // Theater mode
  isTheaterMode: false,

  toggleTheaterMode: () => set((state) => ({ isTheaterMode: !state.isTheaterMode })),

  // Captions
  isCaptionsOn: false,

  toggleCaptions: () => set((state) => ({ isCaptionsOn: !state.isCaptionsOn })),

  // Picture-in-picture
  isPipActive: false,

  setIsPipActive: (isPipActive) => set({ isPipActive }),

  togglePip: async () => {
    const { videoElement, isPipActive } = get();

    if (!videoElement || !document.pictureInPictureEnabled) return;

    if (isPipActive) {
      await document.exitPictureInPicture();
    } else {
      await videoElement.requestPictureInPicture();
    }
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
