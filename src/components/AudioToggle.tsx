import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioToggle() {
  const [enabled, setEnabled] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);

  useEffect(() => () => {
    const context = contextRef.current;
    if (context && context.state !== 'closed') void context.close();
  }, []);

  const toggle = async () => {
    const context = contextRef.current;
    if (enabled) {
      if (context?.state === 'running') await context.suspend();
      setEnabled(false);
      return;
    }

    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return;

    try {
      const audioContext = context ?? new AudioContextClass();
      if (!context) {
        contextRef.current = audioContext;
        const master = audioContext.createGain();
        master.gain.setValueAtTime(0.0001, audioContext.currentTime);
        master.gain.exponentialRampToValueAtTime(0.004, audioContext.currentTime + 1.2);
        master.connect(audioContext.destination);

        // Original, very low-volume ambient tones. Audio starts only after a user gesture.
        [55, 82.41, 110].forEach((frequency, index) => {
          const oscillator = audioContext.createOscillator();
          const voice = audioContext.createGain();
          oscillator.type = index === 1 ? 'triangle' : 'sine';
          oscillator.frequency.value = frequency;
          voice.gain.value = index === 1 ? 0.18 : 0.12;
          oscillator.connect(voice).connect(master);
          oscillator.start();
        });
      }
      if (audioContext.state === 'suspended') await audioContext.resume();
      setEnabled(true);
    } catch {
      setEnabled(false);
    }
  };

  return (
    <button className="audio-toggle" onClick={() => void toggle()} aria-pressed={enabled} aria-label={enabled ? 'Turn ambient sound off' : 'Turn ambient sound on'}>
      {enabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
      <span>SOUND {enabled ? 'ON' : 'OFF'}</span>
    </button>
  );
}
