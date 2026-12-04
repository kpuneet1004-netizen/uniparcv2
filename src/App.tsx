import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import { collections, featuredProducts } from './data';
import Reveal from './components/Reveal';
import AudioToggle from './components/AudioToggle';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setIntroDone(true);
      return;
    }
    const timer = window.setTimeout(() => setIntroDone(true), 1550);
    if (!reduceMotion) {
      const ctx = gsap.context(() => {
        const entrance = gsap.timeline({ delay: 0.35 });
        entrance.fromTo('.hero-copy .eyebrow', { y: 20, autoAlpha: 0, letterSpacing: '0.4em' }, {
          y: 0, autoAlpha: 1, letterSpacing: '0.13em', duration: 0.7, ease: 'power3.out',
        }).fromTo('.hero h1 .hero-line', { yPercent: 115, rotateX: -35 }, {
          yPercent: 0, rotateX: 0, duration: 1.15, stagger: 0.12, ease: 'power4.out',
        }, '-=0.25').fromTo('.hero-bottom, .hero-side-note, .hero-index', { y: 24, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        }, '-=0.5');
        gsap.fromTo('.hero-orbit', { scale: 0.65, autoAlpha: 0, rotate: -35 }, {
          scale: 1, autoAlpha: 1, rotate: 0, duration: 1.8, ease: 'expo.out',
        });
        gsap.to('.hero-orbit', { rotate: 360, duration: 42, repeat: -1, ease: 'none' });
        gsap.to('.hero-orbit-inner', { y: -18, duration: 3.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        gsap.to('.hero-orbit-inner', { rotate: -360, duration: 29, repeat: -1, ease: 'none' });
      });
      return () => {
        window.clearTimeout(timer);
        ctx.revert();
      };
    }
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.section-kicker, .section-heading h2, .intro-grid h2, .manifesto-band p, .closing-section h2').forEach((node) => {
        gsap.fromTo(node, { y: 42, autoAlpha: 0, clipPath: 'inset(0 0 35% 0)' }, {
          y: 0, autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 86%', once: true },
        });
      });
      gsap.to('.manifesto-band', {
        backgroundColor: '#c7ff00', color: '#10100f', ease: 'none',
        scrollTrigger: { trigger: '.manifesto-band', start: 'top 75%', end: 'bottom 25%', scrub: 0.8 },
      });
      gsap.to('.closing-orbit', {
        rotate: 180, scale: 1.18, ease: 'none',
        scrollTrigger: { trigger: '.closing-section', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <div className={`site-shell ${introDone ? 'intro-done' : ''}`}>
      <div className="intro-mark" aria-hidden="true"><span>U</span><i /></div>
      <div className="announcement"><span>MADE FOR THE CULTURE</span><span>NOT JUST THE CLOTHES</span><span>FREE SHIPPING ABOVE ₹1,499</span></div>
      <header className="site-header">
        <a href="#top" className="wordmark" aria-label="UNIPARC home">UNI<span>PARC</span><sup>®</sup></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#collections">EXPLORE</a><a href="#featured">SHOP</a><a href="#manifesto">OUR WORLD</a>
        </nav>
        <div className="header-actions">
          <AudioToggle />
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {menuOpen && <div className="mobile-menu">
        <button className="mobile-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button>
        <a href="#collections" onClick={() => setMenuOpen(false)}>EXPLORE</a>
        <a href="#featured" onClick={() => setMenuOpen(false)}>SHOP</a>
        <a href="#manifesto" onClick={() => setMenuOpen(false)}>OUR WORLD</a>
        <span>WEAR WHAT DEFINES YOU.</span>
      </div>}

      <main id="top">
        <section className="hero" onPointerMove={(event) => {
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
          event.currentTarget.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
        }}>
          <div className="hero-grain" />
          <div className="hero-topline"><span>INDEPENDENT CULTURE LABEL</span><span>EST. MMXXIV · INDIA</span></div>
          <div className="hero-signal" aria-hidden="true"><span>UNIVERSE // 001</span><span>IDENTITY IS INFINITE</span><i /></div>
          <div className="hero-orbit" aria-hidden="true"><div className="orbit-dot" /><div className="orbit-cross">✳</div></div>
          <div className="hero-orbit-inner" aria-hidden="true"><span>U</span></div>
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> A UNIVERSE OF CULTURE</p>
            <h1><span className="hero-line">WEAR WHAT</span><span className="hero-line"><em>DEFINES</em> YOU<span className="period">.</span></span></h1>
            <div className="hero-bottom">
              <p>For the things that make you, <strong>you.</strong><br />Culture isn't just what you consume.<br />It's what you carry.</p>
              <a className="round-link" href="#collections" aria-label="Explore collections"><ArrowDown size={19} /></a>
            </div>
          </div>
          <div className="hero-side-note">YOUR CULTURE. YOUR CANVAS. <span>— UNIPARC</span></div>
          <div className="hero-index">01 <span>/</span> 04</div>
        </section>

        <section className="ticker" aria-label="Brand statement"><div className="ticker-track">
          {Array.from({ length: 4 }, (_, i) => <span key={i}>CULTURE IS PERSONAL <b>✳</b> WEAR IT LOUD <b>✳</b> BE UNAPOLOGETIC <b>✳</b> </span>)}
        </div></section>

        <section className="intro-section section-pad" id="manifesto">
          <Reveal><p className="section-kicker">01 — THE WHY</p></Reveal>
          <div className="intro-grid">
            <Reveal><h2>NOT MADE<br />TO <em>FIT IN.</em></h2></Reveal>
            <Reveal delay={0.12}><div className="intro-statement"><span className="big-asterisk">✳</span><p>We believe the things you love should never need an explanation. The stories, sounds, games, worlds and moments that shaped you — they belong in your everyday.</p><p className="muted">We make culture wearable. Nothing more ordinary. Nothing less personal.</p><a href="#collections" className="text-link">GET TO KNOW US <ArrowUpRight size={15} /></a></div></Reveal>
          </div>
        </section>

        <section className="collection-section section-pad" id="collections">
          <div className="section-heading"><div><p className="section-kicker">02 — FIND YOUR UNIVERSE</p><h2>MADE OF <em>MANY WORLDS.</em></h2></div><span className="heading-side">ONE PLACE. INFINITE IDENTITIES.</span></div>
          <div className="collection-grid">
            {collections.map((item, index) => <Reveal key={item.number} delay={index * 0.08}>
              <a className={`collection-card collection-${item.tone}`} href="#featured">
                <img src={item.image} alt="" loading="lazy" />
                <div className="collection-overlay" />
                <div className="collection-meta"><span>{item.number} / COLLECTION</span><span>{item.tag}</span></div>
                <div className="collection-bottom"><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="card-arrow"><ArrowUpRight size={20} /></span></div>
              </a>
            </Reveal>)}
          </div>
        </section>

        <section className="manifesto-band">
          <span className="manifesto-small">A REMINDER, NOT A RULE.</span>
          <p>YOU DON'T HAVE<br />TO <em>EXPLAIN</em><br />WHAT YOU LOVE<span>.</span></p>
          <span className="manifesto-stamp">BE<br />YOUR<br />OWN<br />UNIVERSE ✳</span>
        </section>

        <section className="featured-section section-pad" id="featured">
          <div className="section-heading"><div><p className="section-kicker">03 — THE CULTURE, IN FORM</p><h2>THINGS WORTH <em>WEARING.</em></h2></div><a href="#collections" className="text-link">EXPLORE THE UNIVERSE <ArrowUpRight size={15} /></a></div>
          <div className="product-grid">
            {featuredProducts.map((product, index) => <Reveal key={product.name} delay={index * 0.1}>
              <article className="product-card">
                <a className="product-image" href="#contact"><img src={product.image} alt={product.name} loading="lazy" /><span className="product-view">DISCOVER <ArrowUpRight size={14} /></span></a>
                <div className="product-info"><div><p>{product.category}</p><h3>{product.name}</h3><span>{product.color}</span></div><strong>{product.price}</strong></div>
              </article>
            </Reveal>)}
          </div>
          <p className="product-disclaimer">CONCEPT PREVIEW — PRODUCT DATA, IMAGERY AND PRICES REQUIRE STORE INTEGRATION.</p>
        </section>

        <section className="closing-section" id="contact">
          <div className="closing-orbit" aria-hidden="true">✳</div>
          <p className="section-kicker">04 — YOUR WORLD. YOUR RULES.</p>
          <h2>FIND YOUR<br /><em>PLACE.</em></h2>
          <a href="https://www.instagram.com/uniparc.in/" target="_blank" rel="noreferrer" className="closing-link">FOLLOW THE CULTURE <ArrowUpRight size={17} /></a>
          <span className="closing-caption">THE UNIVERSE IS BIG ENOUGH FOR ALL OF US.</span>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#top" className="wordmark footer-logo">UNI<span>PARC</span><sup>®</sup></a>
        <p>WEAR WHAT DEFINES YOU.</p>
        <div><a href="https://www.instagram.com/uniparc.in/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="#top">BACK TO TOP ↑</a></div>
        <small>© {new Date().getFullYear()} UNIPARC. MADE FOR THE CULTURE.</small>
      </footer>
    </div>
  );
}