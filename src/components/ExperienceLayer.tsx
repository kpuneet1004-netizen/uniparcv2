import {useEffect,useRef} from 'react';

type AudioStateEvent=CustomEvent<{enabled:boolean}>;

/** A restrained atmosphere layer: pointer-responsive light and optional, quiet UI tones. */
export default function ExperienceLayer(){
  const layerRef=useRef<HTMLDivElement>(null);
  const audioEnabled=useRef(false);
  const audioContext=useRef<AudioContext|null>(null);
  const lastCue=useRef(0);

  useEffect(()=>{
    const layer=layerRef.current;
    if(!layer)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame=0;
    let x=window.innerWidth*.68,y=window.innerHeight*.32;
    let targetX=x,targetY=y;
    const move=(event:PointerEvent)=>{
      targetX=event.clientX;targetY=event.clientY;
      if(!frame)frame=requestAnimationFrame(update);
    };
    const update=()=>{
      frame=0;
      x+=(targetX-x)*.075;y+=(targetY-y)*.075;
      layer.style.setProperty('--glow-x',x+'px');
      layer.style.setProperty('--glow-y',y+'px');
      if(Math.abs(targetX-x)+Math.abs(targetY-y)>1)frame=requestAnimationFrame(update);
    };
    const audioState=(event:Event)=>{
      const enabled=(event as AudioStateEvent).detail?.enabled===true;
      audioEnabled.current=enabled;
      if(enabled&&!audioContext.current){
        try{audioContext.current=new AudioContext();}catch{/* Sound remains optional. */}
      }
      if(enabled&&audioContext.current?.state==='suspended')void audioContext.current.resume();
    };
    const cue=(event:Event)=>{
      if(!audioEnabled.current||!audioContext.current||audioContext.current.state!=='running')return;
      const now=performance.now();
      if(now-lastCue.current<130)return;
      lastCue.current=now;
      const ctx=audioContext.current;
      const osc=ctx.createOscillator(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();
      osc.type='sine';
      osc.frequency.setValueAtTime(event.type==='focusin'?620:460,ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(event.type==='focusin'?780:590,ctx.currentTime+.065);
      filter.type='lowpass';filter.frequency.value=1800;
      gain.gain.setValueAtTime(.0001,ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(.009,ctx.currentTime+.018);
      gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.16);
      osc.connect(filter);filter.connect(gain);gain.connect(ctx.destination);
      osc.start();osc.stop(ctx.currentTime+.17);
      osc.onended=()=>{osc.disconnect();filter.disconnect();gain.disconnect();};
    };
    if(!reduced)window.addEventListener('pointermove',move,{passive:true});
    window.addEventListener('uniparc:audio-state',audioState);
    const pointerCue=(event:Event)=>{
      const target=event.target as Element|null;
      if(target?.closest('a,button,[role="button"]'))cue(event);
    };
    const focusCue=(event:Event)=>{
      const target=event.target as Element|null;
      if(target?.matches('a,button,[role="button"]'))cue(event);
    };
    document.addEventListener('pointerover',pointerCue,{passive:true});
    document.addEventListener('focusin',focusCue);
    return()=>{
      window.removeEventListener('pointermove',move);
      window.removeEventListener('uniparc:audio-state',audioState);
      document.removeEventListener('pointerover',pointerCue);
      document.removeEventListener('focusin',focusCue);
      cancelAnimationFrame(frame);
      void audioContext.current?.close();
      audioContext.current=null;
    };
  },[]);
  return <div ref={layerRef} className="uniparc-atmosphere" aria-hidden="true"><span className="atmosphere-orb atmosphere-orb-one"/><span className="atmosphere-orb atmosphere-orb-two"/><span className="atmosphere-grain"/></div>;
}
