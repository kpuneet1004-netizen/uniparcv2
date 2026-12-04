import {useEffect,useState} from 'react';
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
    return()=>timeline.kill();
  },[]);
  if(!visible)return null;
  return <div className="lux-loader" data-loader-curtain aria-hidden="true"><div className="lux-loader-content" data-loader-content><span className="lux-loader-mark" data-loader-mark>UNIPARC</span><span className="lux-loader-count" data-loader-count>000%</span><span className="lux-loader-caption">CULTURE IN ROTATION</span></div></div>;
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
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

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
      gsap.utils.toArray<HTMLElement>('.culture-card h3,.culture-card p').forEach((el,i)=>{
        gsap.fromTo(el,{y:22,opacity:0},{y:0,opacity:1,duration:.8,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},delay:(i%2)*.06});
      });
      gsap.utils.toArray<HTMLElement>('.product-card').forEach((el,i)=>{
        gsap.fromTo(el,{y:36,opacity:0},{y:0,opacity:1,duration:.85,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%',once:true},delay:i*.08});
      });
      gsap.to('.final-brand',{yPercent:-8,ease:'none',scrollTrigger:{trigger:'.final-brand',start:'top bottom',end:'bottom bottom',scrub:1.1}});
      if(window.matchMedia('(min-width: 900px)').matches){
        ScrollTrigger.create({trigger:'.story-layout',start:'top top+=92',end:'+=850',pin:'.story-feature',pinSpacing:false,anticipatePin:1});
      }
      ScrollTrigger.refresh();
    });
    const refresh=()=>ScrollTrigger.refresh();
    window.addEventListener('load',refresh,{once:true});
    return()=>{window.removeEventListener('load',refresh);context.revert();gsap.ticker.remove(tick);lenis.destroy();ScrollTrigger.getAll().forEach(t=>t.kill());document.documentElement.classList.remove('motion-ready');};
  },[]);
  return null;
}
