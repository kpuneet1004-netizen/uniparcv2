import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioToggle() {
  const [enabled, setEnabled] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);

  useEffect(() => () => {
    void contextRef.current?.close();
  }, []);

  const toggle = async () => {
    const next = !enabled;
    setEnabled(next);
    if (!next) {
      if (contextRef.current?.state === 'running') await contextRef.current.suspend();
      return;
    }
    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return;
    const context = contextRef.current ?? new AudioContextClass();
    contextRef.current = context;
    if (context.state === 'suspended') await context.resume();
    // Original low-volume ambient pulse; created only after an explicit user gesture.
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(55, context.currentTime);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.012, context.currentTime + 1.5);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 1.6);
    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
    };
  };

  return (
    <button className="audio-toggle" onClick={() => void toggle()} aria-pressed={enabled} aria-label={enabled ? 'Turn sound off' : 'Turn sound on'}>
      {enabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
      <span>SOUND {enabled ? 'ON' : 'OFF'}</span>
    </button>
  );
}