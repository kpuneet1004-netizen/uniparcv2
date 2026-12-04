import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import Lenis from 'lenis';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Preloader(){
  const [visible,setVisible]=useState(true);
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const counter={value:0};
    const timeline=gsap.timeline({onComplete:()=>setVisible(false)});
    timeline.to(counter,{value:100,duration:reduced ? 0.12 : 1.05,ease:'power2.out',onUpdate:()=>{const el=document.querySelector('[data-loader-count]');if(el)el.textContent=String(Math.round(counter.value)).padStart(3,'0')+'%';}});
    timeline.to('[data-loader-mark]',{scale:1.08,opacity:.55,duration:.18,yoyo:true,repeat:1,ease:'power2.inOut'},0);
    timeline.to('[data-loader-curtain]',{clipPath:'inset(0 0 100% 0)',duration:reduced ? 0.01 : 0.85,ease:'expo.inOut'},reduced ? 0.12 : 1.05);
    timeline.to('[data-loader-content]',{autoAlpha:0,duration:.2},'<');
    return()=>{timeline.kill();};
  },[]);
  if(!visible)return null;
  return <div className="lux-loader" data-loader-curtain aria-hidden="true"><div className="lux-loader-content" data-loader-content><span className="lux-loader-mark" data-loader-mark><img src="/assets/UNIPARC%20LOGO.svg" alt=""/></span><span className="lux-loader-count" data-loader-count>00%</span><span className="lux-loader-caption">ANIME // GAMING // INTERNET LORE</span></div></div>;
}

export default function MotionEngine(){
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced){
      gsap.set('[data-reveal]',{clearProps:'all'});
      document.documentElement.classList.add('motion-reduced');
      return;
    }
    document.documentElement.classList.add('motion-ready');
    const lenis=new Lenis({lerp:.085,smoothWheel:true,autoRaf:false,anchors:true});
    const tick=(time:number)=>{lenis.raf(time*1000);};
    lenis.on('scroll',()=>ScrollTrigger.update());
    gsap.ticker.add(tick);
    gsap.ticker.fps(60);
    gsap.ticker.lagSmoothing(0);

    const cleanupListeners:Array<()=>void>=[];
    const context=gsap.context(()=>{
      gsap.from('.hero-line > span',{yPercent:115,rotateX:-12,transformOrigin:'50% 100%',letterSpacing:'-.035em',duration:1.2,ease:'expo.out',stagger:.13,delay:1.45});
      gsap.from('.hero-copy .eyebrow,.hero-sub,.hero-copy .text-cta,.hero-note',{y:24,opacity:0,duration:.9,ease:'expo.out',stagger:.1,delay:1.7});
      gsap.from('[data-hero-parallax]',{y:45,scale:1.035,duration:1.6,ease:'power3.out',delay:1.35});
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el)=>{
        gsap.fromTo(el,{y:38,opacity:0},{y:0,opacity:1,duration:1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
      });
      gsap.utils.toArray<HTMLElement>('.culture-card').forEach((el,i)=>{
        gsap.fromTo(el,{y:42,opacity:0,clipPath:'inset(12% 12% 12% 12%)'},{y:0,opacity:1,clipPath:'inset(0% 0% 0% 0%)',duration:1.1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 86%',once:true},delay:i*.09});
      });
      gsap.utils.toArray<HTMLElement>('.culture-card').forEach((el,i)=>{gsap.fromTo(el,{y:i%2? -22:22},{y:i%2?22:-22,ease:'none',scrollTrigger:{trigger:'.culture-grid',start:'top bottom',end:'bottom top',scrub:1.2}});});
      gsap.utils.toArray<HTMLElement>('.culture-card h3,.culture-card p').forEach((el,i)=>{
        gsap.fromTo(el,{y:22,opacity:0},{y:0,opacity:1,duration:.8,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},delay:(i%2)*.06});
      });
      gsap.utils.toArray<HTMLElement>('.product-card').forEach((el,i)=>{
        gsap.fromTo(el,{y:36,opacity:0},{y:0,opacity:1,duration:.85,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%',once:true},delay:i*.08});
      });


      document.querySelectorAll<HTMLElement>('.story-tabs button,.story-feature').forEach((card)=>{
        const move=(event:Event)=>{const pointer=event as PointerEvent,rect=card.getBoundingClientRect(),x=(pointer.clientX-rect.left)/rect.width-.5,y=(pointer.clientY-rect.top)/rect.height-.5;gsap.to(card,{rotateY:x*7,rotateX:-y*6,transformPerspective:900,duration:.35,ease:'power3.out',overwrite:true});card.style.setProperty('--foil-x',(x+0.5)*100+'%');card.style.setProperty('--foil-y',(y+0.5)*100+'%');};
        const reset=()=>gsap.to(card,{rotateX:0,rotateY:0,duration:.55,ease:'power3.out',overwrite:true});
        card.addEventListener('pointermove',move);card.addEventListener('pointerleave',reset);
        cleanupListeners.push(()=>{card.removeEventListener('pointermove',move);card.removeEventListener('pointerleave',reset);});
      });
      document.querySelectorAll<HTMLElement>('.product-image').forEach((card)=>{
        const pill=card.querySelector<HTMLElement>('.inspect-follower');
        if(!pill)return;
        const xTo=gsap.quickTo(pill,'x',{duration:.34,ease:'power3.out'});
        const yTo=gsap.quickTo(pill,'y',{duration:.34,ease:'power3.out'});
        const enter=()=>gsap.to(pill,{autoAlpha:1,scale:1,duration:.22,ease:'power2.out'});
        const leave=()=>gsap.to(pill,{autoAlpha:0,scale:.88,x:0,y:0,duration:.25,ease:'power2.out'});
        const move=(event:Event)=>{const pointer=event as PointerEvent,rect=card.getBoundingClientRect();xTo(pointer.clientX-rect.left-rect.width/2);yTo(pointer.clientY-rect.top-rect.height/2);};
        card.addEventListener('pointerenter',enter);card.addEventListener('pointerleave',leave);card.addEventListener('pointermove',move);
        cleanupListeners.push(()=>{card.removeEventListener('pointerenter',enter);card.removeEventListener('pointerleave',leave);card.removeEventListener('pointermove',move);});
      });
      document.querySelectorAll<HTMLElement>('.comparison').forEach((comparison)=>{
        const line=comparison.querySelector<HTMLElement>('.compare-line');
        if(!line)return;
        const move=(event:Event)=>{const pointer=event as PointerEvent,rect=comparison.getBoundingClientRect(),lineX=rect.left+rect.width*(parseFloat(line.style.left||'50%')/100);const near=Math.abs(pointer.clientX-lineX)<90;gsap.to(line,{scale:near?1.08:1,duration:.24,ease:'power2.out'});};
        comparison.addEventListener('pointermove',move);
        cleanupListeners.push(()=>comparison.removeEventListener('pointermove',move));
      });
      ScrollTrigger.create({trigger:'.market-strip',start:'top bottom',end:'bottom top',onUpdate:self=>{
        const velocity=self.getVelocity(),track=document.querySelector<HTMLElement>('.market-track');
        if(track){track.style.setProperty('--marquee-duration',Math.max(8,Math.min(30,24-Math.abs(velocity)/220))+'s');gsap.to(track,{skewY:gsap.utils.clamp(-.6,.6,velocity/7000),duration:.2,overwrite:true});}
      }});
      gsap.to('.final-brand',{yPercent:-8,ease:'none',scrollTrigger:{trigger:'.final-brand',start:'top bottom',end:'bottom bottom',scrub:1.1}});
      if(window.matchMedia('(min-width: 900px)').matches){
        ScrollTrigger.create({trigger:'.story-layout',start:'top top+=92',end:'+=850',pin:'.story-feature',pinSpacing:false,anticipatePin:1});
      }
      ScrollTrigger.refresh();
    });
    const refresh=()=>ScrollTrigger.refresh();
    window.addEventListener('load',refresh,{once:true});
    return()=>{window.removeEventListener('load',refresh);cleanupListeners.forEach(fn=>fn());context.revert();gsap.ticker.remove(tick);lenis.destroy();ScrollTrigger.getAll().forEach(t=>t.kill());document.documentElement.classList.remove('motion-ready');};
  },[]);
  return null;
}

export function FabricRipple({source}:{source:string}){
  const canvasRef=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=canvasRef.current;
    if(!canvas||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let renderer:THREE.WebGLRenderer;
    let frame=0,active=false,disposed=false;
    const mouse=new THREE.Vector2(.5,.5),target=new THREE.Vector2(.5,.5);
    const clock=new THREE.Clock();
    let material:THREE.ShaderMaterial;
    let texture:THREE.Texture;
    try{
      renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'low-power'});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
      renderer.setSize(canvas.clientWidth||640,canvas.clientHeight||640,false);
      const loader=new THREE.TextureLoader();
      loader.load(source,(loaded)=>{
        if(disposed){loaded.dispose();return;}
        texture=loaded;texture.colorSpace=THREE.SRGBColorSpace;
        material=new THREE.ShaderMaterial({transparent:true,uniforms:{uTexture:{value:texture},uTime:{value:0},uMouse:{value:mouse},uStrength:{value:.012}},vertexShader:'varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position,1.0);}',fragmentShader:'uniform sampler2D uTexture; uniform float uTime; uniform vec2 uMouse; uniform float uStrength; varying vec2 vUv; void main(){vec2 uv=vUv; vec2 delta=uv-uMouse; float d=length(delta); float ripple=sin(d*34.0-uTime*4.0)*exp(-d*20.0); float weave=sin(uv.y*20.0+uTime*.35)*cos(uv.x*17.0-uTime*.25)*.0015; uv+=normalize(delta+vec2(.0001))*ripple*uStrength+vec2(weave); gl_FragColor=texture2D(uTexture,uv);}'});
        const scene=new THREE.Scene(),camera=new THREE.Camera(),geometry=new THREE.PlaneGeometry(2,2),quad=new THREE.Mesh(geometry,material);scene.add(quad);
        const resize=()=>{const w=canvas.clientWidth||640,h=canvas.clientHeight||640;renderer.setSize(w,h,false);};
        const observer=new ResizeObserver(resize);observer.observe(canvas);
        const host=canvas.closest('.hero-image');host?.classList.add('has-webgl');
        const render=()=>{if(!active||disposed)return;frame=requestAnimationFrame(render);mouse.lerp(target,.075);material.uniforms.uMouse.value=mouse;material.uniforms.uTime.value=clock.getElapsedTime();renderer.render(scene,camera);};
        const visibility=new IntersectionObserver(entries=>{active=entries[0]?.isIntersecting??false;if(active){clock.start();render();}else cancelAnimationFrame(frame);},{threshold:.05});
        visibility.observe(canvas);
        const pointer=(e:Event)=>{const event=e as PointerEvent,rect=canvas.getBoundingClientRect();target.set((event.clientX-rect.left)/rect.width,1-(event.clientY-rect.top)/rect.height);};
        host?.addEventListener('pointermove',pointer,{passive:true});
        canvas.dataset.webglReady='true';
        (canvas as HTMLCanvasElement & {cleanup?:()=>void}).cleanup=()=>{visibility.disconnect();observer.disconnect();host?.removeEventListener('pointermove',pointer);cancelAnimationFrame(frame);material.dispose();geometry.dispose();texture.dispose();renderer.dispose();host?.classList.remove('has-webgl');};
      },undefined,()=>{canvas.dataset.webglReady='fallback';});
    }catch{canvas.dataset.webglReady='fallback';}
    return()=>{disposed=true;cancelAnimationFrame(frame);(canvas as HTMLCanvasElement & {cleanup?:()=>void}).cleanup?.();};
  },[source]);
  return <canvas ref={canvasRef} className="fabric-ripple" aria-hidden="true"/>;
}
