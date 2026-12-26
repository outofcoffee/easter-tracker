import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

const BACKING_TRACK_VOLUME = 0.2;

interface AudioGraph {
  context: AudioContext;
  source: MediaElementAudioSourceNode;
  gain: GainNode;
}

export interface BackingTrackController {
  audioRef: RefObject<HTMLAudioElement | null>;
  isPlaying: boolean;
  hasError: boolean;
  togglePlayback: () => Promise<void>;
  handlePause: () => void;
  handleError: () => void;
}

function createAudioGraph(audio: HTMLAudioElement): AudioGraph {
  const context = new AudioContext();
  const source = context.createMediaElementSource(audio);
  const gain = context.createGain();
  gain.gain.value = BACKING_TRACK_VOLUME;
  source.connect(gain);
  gain.connect(context.destination);
  return { context, source, gain };
}

async function startPlayback(audio: HTMLAudioElement, graph: AudioGraph): Promise<void> {
  // Call both browser APIs before awaiting so iPad still treats this as a user gesture.
  const resumePromise = graph.context.state === 'running'
    ? Promise.resolve()
    : graph.context.resume();
  const playPromise = audio.play();
  await Promise.all([resumePromise, playPromise]);
}

function disconnectAudioGraph(graph: AudioGraph | null): void {
  if (!graph) return;
  graph.source.disconnect();
  graph.gain.disconnect();
  void graph.context.close().catch(() => {
    // The browser may already have closed the context during page teardown.
  });
}

export function useBackingTrack(src: string): BackingTrackController {
  const audioRef = useRef<HTMLAudioElement>(null);
  const graphRef = useRef<AudioGraph | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
      disconnectAudioGraph(graphRef.current);
      graphRef.current = null;
    };
  }, [src]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    setHasError(false);
    try {
      const graph = graphRef.current ?? createAudioGraph(audio);
      graphRef.current = graph;
      await startPlayback(audio, graph);
      setIsPlaying(!audio.paused);
    } catch {
      audio.pause();
      setIsPlaying(false);
      setHasError(true);
    }
  };

  const handlePause = () => setIsPlaying(false);
  const handleError = () => {
    setIsPlaying(false);
    setHasError(true);
  };

  return {
    audioRef,
    isPlaying,
    hasError,
    togglePlayback,
    handlePause,
    handleError,
  };
}
