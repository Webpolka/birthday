import { useCallback, useEffect, useRef, useState } from 'react';

export interface AudioState {
  playing: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  available: boolean;
  error: string | null;
}

export function useAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<AudioState>({
    playing: false,
    currentTime: 0,
    duration: 0,
    volume: 0.7,
    muted: false,
    available: true,
    error: null,
  });

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.loop = true;
    audio.volume = 0.7;
    audioRef.current = audio;

    let cancelled = false;

    const onLoaded = () => {
      if (cancelled) return;
      setState((s) => ({ ...s, duration: audio.duration || 0, available: true, error: null }));
    };
    const onTime = () => {
      if (cancelled) return;
      setState((s) => ({ ...s, currentTime: audio.currentTime }));
    };
    const onEnd = () => {
      if (cancelled) return;
      setState((s) => ({ ...s, playing: false }));
    };
    const onError = () => {
      if (cancelled) return;
      setState((s) => ({
        ...s,
        available: false,
        error: 'Музыкальный файл не найден. Добавьте birthday.mp3 в public/audio/.',
        playing: false,
      }));
    };
    const onPlay = () => !cancelled && setState((s) => ({ ...s, playing: true }));
    const onPause = () => !cancelled && setState((s) => ({ ...s, playing: false }));

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('ended', onEnd);
    audio.addEventListener('error', onError);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    audio.src = src;
    audio.load();

    return () => {
      cancelled = true;
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('ended', onEnd);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.src = '';
      audioRef.current = null;
    };
  }, [src]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !state.available) return false;
    try {
      await audio.play();
      return true;
    } catch {
      setState((s) => ({ ...s, playing: false }));
      return false;
    }
  }, [state.available]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(async () => {
    if (state.playing) {
      pause();
      return false;
    }
    return play();
  }, [state.playing, play, pause]);

  const setVolume = useCallback((v: number) => {
    const audio = audioRef.current;
    const clamped = Math.max(0, Math.min(1, v));
    if (audio) audio.volume = clamped;
    setState((s) => ({ ...s, volume: clamped, muted: clamped === 0 }));
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    setState((s) => {
      const nextMuted = !s.muted;
      if (audio) audio.muted = nextMuted;
      return { ...s, muted: nextMuted };
    });
  }, []);

  const seek = useCallback((t: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = t;
      setState((s) => ({ ...s, currentTime: t }));
    }
  }, []);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setState((s) => ({ ...s, playing: false, currentTime: 0 }));
  }, []);

  return { ...state, play, pause, toggle, setVolume, toggleMute, seek, stop };
}