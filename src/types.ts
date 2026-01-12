
export interface Clip {
  id: string;
  buffer: AudioBuffer;
  startTime: number; // in seconds
  duration: number; // in seconds (playback duration, might be trimmed)
  offset: number; // in seconds (start point within the buffer)
  volume: number; // 0 to 1
  pan: number; // -1 to 1
  name: string;
}

export interface Track {
  id: string;
  name: string;
  clips: Clip[];
  volume: number;
  pan: number;
  muted: boolean;
  soloed: boolean;
}

export interface ProjectState {
  tracks: Track[];
  bpm: number;
  isPlaying: boolean;
  currentTime: number;
}
