import { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';
import { Recorder } from './audio/Recorder';
import type { Clip, Track } from './types';
import { Play, Square, Mic, Save } from 'lucide-react';
import { audioEngine } from './audio/Engine';
import './App.css';

// Instantiate outside component to persist
const recorder = new Recorder();

function App() {
  const [tracks, setTracks] = useState<Track[]>([
    { id: 'track-1', name: 'Vocals', clips: [], volume: 0, pan: 0, muted: false, soloed: false },
    { id: 'track-2', name: 'Backing', clips: [], volume: 0, pan: 0, muted: false, soloed: false },
  ]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const recordingStartTime = useRef<number>(0);

  // Initial setup for transport
  useEffect(() => {
    // Loop update for UI (optional, for scrubbing cursor)
    const interval = setInterval(() => {
      if (Tone.Transport.state === 'started') {
        // force update if needed for cursor
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handlePlayPause = async () => {
    try {
      if (Tone.context.state !== 'running') {
        await Tone.start();
      }

      if (isPlaying) {
        audioEngine.pause();
      } else {
        audioEngine.play();
      }
      setIsPlaying(!isPlaying);
    } catch (e) {
      console.error("Playback error:", e);
      alert("Error starting playback. Check console.");
    }
  };

  const handleStop = () => {
    audioEngine.stop();
    setIsPlaying(false);
    setIsRecording(false);
  };

  const handleRecord = async () => {
    try {
      // Ensure AudioContext is ready (user gesture)
      if (Tone.context.state !== 'running') {
        await Tone.start();
      }

      if (isRecording) {
        // STOP RECORDING
        const buffer = await recorder.stop();
        setIsRecording(false);

        // Use the start time captured when we started recording
        const startTime = recordingStartTime.current;
        console.log("Recorded clip start time:", startTime, "duration:", buffer.duration);

        const newClip: Clip = {
          id: crypto.randomUUID(),
          buffer: buffer,
          startTime: startTime,
          duration: buffer.duration,
          offset: 0,
          volume: 1,
          pan: 0,
          name: `Recording ${tracks[0].clips.length + 1}`
        };

        // Add to first track
        setTracks(prev => {
          const newTracks = [...prev];
          newTracks[0].clips = [...newTracks[0].clips, newClip];
          return newTracks;
        });

        audioEngine.loadClip(newClip, tracks[0].id);

      } else {
        // START RECORDING
        await recorder.start();
        recordingStartTime.current = Tone.Transport.seconds; // Capture current transport time
        console.log("Recording started at:", recordingStartTime.current);

        setIsRecording(true);
        audioEngine.play();
        setIsPlaying(true);
      }
    } catch (e) {
      console.error("Recording error:", e);
      alert("Error recording. Check permission or console.");
      setIsRecording(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Song Maker Maker</h1>
        <div className="transport-controls">
          <button onClick={handleStop} title="Stop"><Square size={20} /></button>
          <button onClick={handlePlayPause} title={isPlaying ? "Pause" : "Play"}>
            {isPlaying ? <Square size={20} fill="currentColor" /> : <Play size={20} />}
          </button>
          <button
            onClick={handleRecord}
            className={`record-btn ${isRecording ? 'recording' : ''}`}
            title="Record"
          >
            <Mic size={20} />
          </button>
        </div>
        <div className="actions">
          <button><Save size={20} /> Export</button>
        </div>
      </header>

      <main className="timeline-area">
        {tracks.map(track => (
          <div key={track.id} className="track-lane">
            <div className="track-header">
              <span>{track.name}</span>
              <div className="track-controls">
                <input type="range" min="-10" max="10" defaultValue={0} />
              </div>
            </div>
            <div className="track-content">
              {track.clips.map(clip => (
                <div
                  key={clip.id}
                  className="clip-node"
                  style={{
                    left: `${clip.startTime * 50}px`, // 50px per second zoom
                    width: `${clip.duration * 50}px`
                  }}
                  title={`Start: ${clip.startTime.toFixed(2)}s`}
                >
                  {clip.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;
