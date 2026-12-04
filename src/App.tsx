import { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { collections, featuredProducts, universes, type Product, type ProductUniverse } from './data';
import Reveal from './components/Reveal';
import AudioToggle from './components/AudioToggle';
import ProductDrawer from './components/ProductDrawer';
import LensSection from './components/LensSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [activeUniverse, setActiveUniverse] = useState<ProductUniverse | 'All'>('All');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [soundOn, setSoundOn] = useState(false);

  const closeProduct = useCallback(() => setActiveProduct(null), []);
  const playUiClick = useCallback(() => {
    if (!soundOn || !window.AudioContext) return;
    try {
      const context = new window.AudioContext();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(640, context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(420, context.currentTime + 0.035);
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.018, context.currentTime + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.055);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.06);
      oscillator.onended = () => void context.close();
    } catch {
      // Tactile audio is optional; interaction remains functional without it.
    }
  }, [soundOn]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIntroDone(true);
      return;
    }
    const timer = window.setTimeout(() => setIntroDone(true), 1050);
    const ctx = gsap.context(() => {
      gsap.timeline({ delay: 0.12 })
        .fromTo('.hero-kicker', { y: 18, autoAlpha: 0, letterSpacing: '0.35em' }, { y: 0, autoAlpha: 1, letterSpacing: '0.14em', duration: 0.65, ease: 'power3.out' })
        .fromTo('.hero-title .headline-line', { yPercent: 112, rotateX: -30 }, { yPercent: 0, rotateX: 0, duration: 1.05, stagger: 0.11, ease: 'power4.out' }, '-=0.2')
        .fromTo('.hero-description, .hero-bottomline, .hero-coordinates', { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out' }, '-=0.45');
      gsap.fromTo('.hero-emblem', { scale: 0.72, autoAlpha: 0, rotate: -24 }, { scale: 1, autoAlpha: 1, rotate: 0, duration: 1.45, ease: 'expo.out' });
      gsap.to('.hero-emblem', { rotate: 360, duration: 48, repeat: -1, ease: 'none' });
      gsap.to('.hero-emblem-core', { y: -14, duration: 3.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.hero-emblem-core', { rotate: -360, duration: 32, repeat: -1, ease: 'none' });
      gsap.to('.hero-emblem', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.opening', start: 'top top', end: 'bottom top', scrub: 1 } });
    });
    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-motion').forEach((node) => {
        gsap.fromTo(node, { y: 42, autoAlpha: 0, clipPath: 'inset(0 0 18% 0)' }, {
          y: 0, autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 87%', once: true },
        });
      });
      gsap.to('.philosophy-band', {
        backgroundColor: '#D4FF00', color: '#09090B', ease: 'none',
        scrollTrigger: { trigger: '.philosophy-band', start: 'top 78%', end: 'bottom 24%', scrub: 0.75 },
      });
      gsap.to('.community-orbit', {
        rotate: 180, scale: 1.12, ease: 'none',
        scrollTrigger: { trigger: '.community-section', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const nodes = gsap.utils.toArray<HTMLElement>('.magnetic');
    const cleanups = nodes.map((node) => {
      const move = (event: PointerEvent) => {
        const rect = node.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
        gsap.to(node, { x, y, duration: 0.28, ease: 'power3.out', overwrite: true });
      };
      const reset = () => gsap.to(node, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1,0.45)', overwrite: true });
      node.addEventListener('pointermove', move);
      node.addEventListener('pointerleave', reset);
      return () => {
        node.removeEventListener('pointermove', move);
        node.removeEventListener('pointerleave', reset);
        gsap.killTweensOf(node);
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const visibleProducts = activeUniverse === 'All'
    ? featuredProducts
    : featuredProducts.filter((product) => product.universe === activeUniverse);

  const chooseUniverse = (universe: ProductUniverse | 'All') => {
    setActiveUniverse(universe);
    playUiClick();
  };

  return (
    <div className={`site-shell ${introDone ? 'intro-done' : ''}`}>
      <div className="intro-mark" aria-hidden="true"><span>U</span><i /></div>
      <div className="announcement"><span>MADE FOR THE CULTURE</span><span>NOT JUST THE CLOTHES</span><span>HEAVYWEIGHT · 250 GSM</span></div>
      <header className="site-header">
        <a href="#opening" className="wordmark" aria-label="UNIPARC home">UNI<span>PARC</span><sup>®</sup></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#opening">EXPLORE</a>
          <a href="#universes">COLLECTIONS</a>
          <a href="#archive">SHOP</a>
          <a href="#philosophy">OUR WORLD</a>
        </nav>
        <div className="header-actions">
          <AudioToggle onEnabledChange={setSoundOn} />
          <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {menuOpen && <div className="mobile-menu">
        <button className="mobile-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button>
        <a href="#opening" onClick={() => setMenuOpen(false)}>EXPLORE</a>
        <a href="#universes" onClick={() => setMenuOpen(false)}>COLLECTIONS</a>
        <a href="#archive" onClick={() => setMenuOpen(false)}>SHOP</a>
        <a href="#philosophy" onClick={() => setMenuOpen(false)}>OUR WORLD</a>
        <span>WEAR WHAT DEFINES YOU.</span>
      </div>}

      <main id="top">
        <section className="hero opening" id="opening" onPointerMove={(event) => {
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
          event.currentTarget.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
        }}>
          <div className="hero-grain" />
          <div className="hero-topline"><span>INDEPENDENT CULTURE LABEL</span><span>EST. MMXXIV · INDIA</span></div>
          <div className="hero-signal" aria-hidden="true"><span>UNIVERSE // 001</span><span>IDENTITY IS INFINITE</span><i /></div>
          <div className="hero-emblem" aria-hidden="true"><div className="emblem-dot" /><div className="emblem-cross">✳</div></div>
          <div className="hero-emblem-core" aria-hidden="true"><span>U</span></div>
          <div className="hero-copy">
            <p className="eyebrow hero-kicker"><span className="eyebrow-dot" /> A UNIVERSE OF CULTURE</p>
            <h1 className="hero-title"><span className="headline-line">WEAR WHAT</span><span className="headline-line"><em>DEFINES</em> YOU<span className="period">.</span></span></h1>
            <div className="hero-bottom hero-bottomline">
              <p className="hero-description">For the things that make you, <strong>you.</strong><br />Culture isn't just what you consume.<br />It's what you carry.</p>
              <a className="round-link magnetic" href="#philosophy" aria-label="Scroll to our philosophy"><ArrowDown size={19} /></a>
            </div>
          </div>
          <div className="hero-side-note">YOUR CULTURE. YOUR CANVAS. <span>— UNIPARC</span></div>
          <div className="hero-index hero-coordinates">01 <span>/</span> 06</div>
        </section>

        <section className="ticker" aria-label="Brand statement"><div className="ticker-track">
          {Array.from({ length: 4 }, (_, index) => <span key={index}>CULTURE IS PERSONAL <b>✳</b> WEAR IT LOUD <b>✳</b> BE UNAPOLOGETIC <b>✳</b> </span>)}
        </div></section>

        <section className="philosophy-section section-pad" id="philosophy">
          <Reveal><p className="section-kicker">02 — THE PHILOSOPHY</p></Reveal>
          <div className="intro-grid">
            <Reveal><h2>NOT MADE<br />TO <em>FIT IN.</em></h2></Reveal>
            <Reveal delay={0.12}><div className="intro-statement"><span className="big-asterisk">✳</span><p>We believe the things you love should never need an explanation. The stories, sounds, games, worlds and moments that shaped you — they belong in your everyday.</p><p className="muted">We make culture wearable. Nothing more ordinary. Nothing less personal.</p><a href="#universes" className="text-link">FIND YOUR WORLD <ArrowUpRight size={15} /></a></div></Reveal>
          </div>
        </section>

        <section className="philosophy-band">
          <span className="manifesto-small">A REMINDER, NOT A RULE.</span>
          <p>YOU DON'T HAVE<br />TO <em>EXPLAIN</em><br />WHAT YOU LOVE<span>.</span></p>
          <span className="manifesto-stamp">BE<br />YOUR<br />OWN<br />UNIVERSE ✳</span>
        </section>

        <section className="universe-section section-pad" id="universes">
          <div className="section-heading reveal-motion"><div><p className="section-kicker">03 — SWITCH YOUR UNIVERSE</p><h2>MADE OF <em>MANY WORLDS.</em></h2></div><span className="heading-side">ONE PLACE. INFINITE IDENTITIES.</span></div>
          <div className="universe-toolbar">
            <p>Every obsession has a home.</p>
            <button className={activeUniverse === 'All' ? 'universe-filter is-active' : 'universe-filter'} onClick={() => chooseUniverse('All')} aria-pressed={activeUniverse === 'All'}>ALL WORLDS <span>↗</span></button>
          </div>
          <div className="collection-grid">
            {collections.map((item, index) => <Reveal key={item.number} delay={index * 0.07}>
              <button className={`collection-card collection-${item.tone} ${activeUniverse === item.universe ? 'is-current' : ''}`} onClick={() => chooseUniverse(item.universe)} aria-pressed={activeUniverse === item.universe}>
                <img src={item.image} alt="" loading="lazy" decoding="async" />
                <div className="collection-overlay" />
                <div className="collection-meta"><span>{item.number} / UNIVERSE</span><span>{item.tag}</span></div>
                <div className="collection-bottom"><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="card-arrow"><ArrowUpRight size={20} /></span></div>
              </button>
            </Reveal>)}
          </div>
          <p className="universe-selection" aria-live="polite">{activeUniverse === 'All' ? 'SHOWING THE FULL CULTURE ARCHIVE' : `UNIVERSE SELECTED / ${activeUniverse.toUpperCase()}`}</p>
        </section>

        <LensSection onInteraction={playUiClick} />

        <section className="archive-section section-pad" id="archive">
          <div className="section-heading reveal-motion"><div><p className="section-kicker">05 — THE PRODUCT ARCHIVE</p><h2>THINGS WORTH <em>WEARING.</em></h2></div><span className="archive-count mono-label">{String(visibleProducts.length).padStart(2, '0')} / DROPS</span></div>
          <div className="archive-filters" role="group" aria-label="Filter products by universe">
            <button className={activeUniverse === 'All' ? 'is-active' : ''} onClick={() => chooseUniverse('All')}>ALL</button>
            {universes.map((item) => <button key={item.name} className={activeUniverse === item.name ? 'is-active' : ''} onClick={() => chooseUniverse(item.name)}>{item.name.toUpperCase()}</button>)}
          </div>
          {visibleProducts.length === 0 && <div className="archive-empty"><span className="mono-label">UNIVERSE / ${activeUniverse.toUpperCase()}</span><p>This world is part of the archive. Its next drop is still being curated.</p></div>}
          <div className="product-grid">
            {visibleProducts.map((product, index) => <Reveal key={product.id} delay={index * 0.08}>
              <article className="product-card">
                <button className="product-image" onClick={() => { setActiveProduct(product); playUiClick(); }} aria-label={`Discover ${product.name} drop ${product.drop}`}>
                  <img src={product.image} alt={`${product.name} ${product.drop} UNIPARC tee`} loading="lazy" decoding="async" />
                  <span className="product-view">DISCOVER <ArrowUpRight size={14} /></span>
                  <span className="product-drop">DROP / {product.drop}</span>
                </button>
                <div className="product-info"><div><p>{product.category}</p><h3>{product.name} / {product.drop}</h3><span>250 GSM · OVERSIZED</span></div><strong>{product.priceLabel}</strong></div>
              </article>
            </Reveal>)}
          </div>
          <p className="archive-note">HEAVYWEIGHT 250 GSM · 100% COMBED COTTON · DROP-SHOULDER BOXY FIT</p>
        </section>

        <section className="community-section closing-section" id="community">
          <div className="community-orbit" aria-hidden="true">✳</div>
          <p className="section-kicker">06 — COMMUNITY & CULTURE</p>
          <h2>YOUR WORLD.<br /><em>YOUR RULES.</em></h2>
          <p className="community-copy">A place for the stories, references and people that make culture feel personal. The archive keeps growing—with you in it.</p>
          <a href="https://www.instagram.com/uniparc.in/" target="_blank" rel="noreferrer" className="closing-link magnetic">JOIN THE CULTURE <ArrowUpRight size={17} /></a>
          <span className="closing-caption">THE UNIVERSE IS BIG ENOUGH FOR ALL OF US.</span>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#opening" className="wordmark footer-logo">UNI<span>PARC</span><sup>®</sup></a>
        <p>WEAR WHAT DEFINES YOU.</p>
        <div><a href="https://www.instagram.com/uniparc.in/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="#opening">BACK TO TOP ↑</a></div>
        <small>© {new Date().getFullYear()} UNIPARC. MADE FOR THE CULTURE.</small>
      </footer>
      <ProductDrawer product={activeProduct} onClose={closeProduct} />
    </div>
  );
}
