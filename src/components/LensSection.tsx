import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { lensImages } from '../data';

type LensSectionProps = { onInteraction?: () => void };

export default function LensSection({ onInteraction }: LensSectionProps) {
  const [position, setPosition] = useState(52);
  const setLens = (next: number, play = true) => {
    setPosition(next);
    if (play) onInteraction?.();
  };

  return (
    <section className="lens-section section-pad" id="lens">
      <div className="section-heading lens-heading">
        <div><p className="section-kicker">04 — DISTANCE VS. UP-CLOSE</p><h2>THE DETAIL IS<br /><em>THE IDENTITY.</em></h2></div>
        <p className="lens-intro">From across the room, it’s a tee. Up close, it’s your whole universe.</p>
      </div>
      <div className="lens-frame">
        <div className="lens-label-row">
          <span>01 / EVERYDAY SILHOUETTE</span>
          <span>02 / THE CULTURE IN DETAIL</span>
        </div>
        <div className="lens-visual">
          <img className="lens-distance" src={lensImages.distance} alt="UNIPARC tee seen as a wearable, everyday silhouette" loading="lazy" decoding="async" />
          <div className="lens-close-layer" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            <img src={lensImages.close} alt="Close-up view of UNIPARC graphic tee artwork" loading="lazy" decoding="async" />
          </div>
          <div className="lens-divider" style={{ left: `${position}%` }} aria-hidden="true"><span><ArrowLeftRight size={17} /></span></div>
          <input className="lens-range" type="range" min="0" max="100" value={position} onChange={(event) => setLens(Number(event.target.value), false)} aria-label="Compare garment at distance and up close" />
        </div>
        <div className="lens-controls">
          <button className={position < 50 ? 'is-active' : ''} onClick={() => setLens(0)}>DISTANCE</button>
          <button className="lens-drag-hint" onClick={() => setLens(position === 52 ? 70 : 52)}>DRAG TO EXPLORE <ArrowLeftRight size={13} /></button>
          <button className={position >= 50 ? 'is-active' : ''} onClick={() => setLens(100)}>UP-CLOSE</button>
        </div>
      </div>
    </section>
  );
}
