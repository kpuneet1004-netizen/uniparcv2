import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const STORAGE_KEY = 'uniparc-sound-enabled';

type AudioToggleProps = { onEnabledChange?: (enabled: boolean) => void };

export default function AudioToggle({ onEnabledChange }: AudioToggleProps) {
  const [enabled, setEnabled] = useState(false);
  const [preferredOn, setPreferredOn] = useState(() => {
    try { return window.localStorage.getItem(STORAGE_KEY) === 'true'; } catch { return false; }
  });
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrame = useRef<number | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = 0;
    // Restore the preference label only. Playback waits for a user gesture.
    // This honors browser autoplay policy without losing the saved choice.
    return () => {
      if (fadeFrame.current !== null) window.cancelAnimationFrame(fadeFrame.current);
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  const fadeTo = (target: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeFrame.current !== null) window.cancelAnimationFrame(fadeFrame.current);
    const start = audio.volume;
    const beganAt = performance.now();
    const duration = 850;
    const step = (now: number) => {
      const progress = Math.min(1, (now - beganAt) / duration);
      audio.volume = start + (target - start) * (1 - Math.pow(1 - progress, 3));
      if (progress < 1) fadeFrame.current = window.requestAnimationFrame(step);
      else {
        fadeFrame.current = null;
        if (target === 0) audio.pause();
      }
    };
    fadeFrame.current = window.requestAnimationFrame(step);
  };

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (enabled) {
      setEnabled(false);
      setPreferredOn(false);
      onEnabledChange?.(false);
      try { window.localStorage.setItem(STORAGE_KEY, 'false'); } catch { /* optional */ }
      fadeTo(0);
      return;
    }
    try {
      audio.volume = 0;
      await audio.play();
      setEnabled(true);
      setPreferredOn(true);
      onEnabledChange?.(true);
      try { window.localStorage.setItem(STORAGE_KEY, 'true'); } catch { /* optional */ }
      fadeTo(0.22);
    } catch {
      setEnabled(false);
      onEnabledChange?.(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/assets/Audio.mp3" loop preload="none" />
      <button className="audio-toggle" onClick={() => void toggle()} aria-pressed={enabled} aria-label={enabled ? 'Turn soundtrack off' : preferredOn ? 'Resume saved soundtrack; tap to activate' : 'Turn soundtrack on'}>
        {enabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
        <span>SOUND {enabled ? 'ON' : preferredOn ? 'ON · TAP' : 'OFF'}</span>
      </button>
    </>
  );
}
