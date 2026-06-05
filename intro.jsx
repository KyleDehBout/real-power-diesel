// ============================================================
// REVEAL INTRO — blueprint print reveal
//
// Phase 1 (0 – 1.2s)   plotter head sweeps L→R, prints logo in cyan
// Phase 2 (1.2 – 1.8s) ink develops: cyan filter blooms to real colour
// Phase 3 (1.8 – ∞)    hold: tagline wipes in, scroll cue ready
// Phase 4 (scroll)      zoom-into-logo exit, site rises behind
// ============================================================

function RevealIntro({ accent = 'var(--rpd-red)', siteRef, onDone }) {
  const overlayRef  = React.useRef(null);
  const groupRef    = React.useRef(null);   // zoom target on scroll exit
  const revealedRef = React.useRef(null);   // clipped logo layer (cyan → real)
  const plotterRef  = React.useRef(null);   // plotter head glow
  const flashRef    = React.useRef(null);   // ink wash burst
  const tagRef      = React.useRef(null);   // tagline
  const cueRef      = React.useRef(null);   // scroll cue

  const progress   = React.useRef(0);
  const finished   = React.useRef(false);
  const rafPending = React.useRef(false);

  const reduced = typeof window !== 'undefined' &&
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── scroll-exit: zoom group into logo centre, crossfade to site ──
  const apply = () => {
    rafPending.current = false;
    const p       = progress.current;
    const group   = groupRef.current;
    const overlay = overlayRef.current;
    const site    = siteRef && siteRef.current;
    if (!group || !overlay) return;

    group.style.transformOrigin = '50% 42%';
    const ez = Math.pow(p, 2.35);
    group.style.transform = 'scale(' + (1 + ez * 28) + ')';
    group.style.opacity   = String(p < 0.46 ? 1 : Math.max(0, 1 - (p - 0.46) / 0.44));

    const bg = p < 0.55 ? 1 : Math.max(0, 1 - (p - 0.55) / 0.45);
    overlay.style.backgroundColor = 'rgba(13,13,13,' + bg + ')';

    if (cueRef.current) cueRef.current.style.opacity = p > 0.015 ? '0' : '';
    if (tagRef.current) tagRef.current.style.opacity  = p > 0.015 ? '0' : '';

    if (site) {
      const s = 1.16 - 0.16 * Math.min(1, p / 0.96);
      site.style.transform = 'scale(' + s + ')';
      site.style.opacity   = String(Math.min(1, Math.max(0, (p - 0.3) / 0.55)));
    }

    if (p >= 1) finish();
  };

  const schedule = () => {
    if (rafPending.current) return;
    rafPending.current = true;
    requestAnimationFrame(apply);
  };

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    const site = siteRef && siteRef.current;
    if (site) { site.style.transform = ''; site.style.opacity = ''; }
    document.body.style.overflow = '';
    if (onDone) onDone();
  };

  const bump = (delta) => {
    progress.current = Math.min(1, Math.max(0, progress.current + delta));
    schedule();
  };

  React.useEffect(() => {
    if (reduced) { finish(); return; }

    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    // Phase 1 — plotter sweep starts immediately on mount
    if (plotterRef.current)  plotterRef.current.classList.add('scanning');
    if (revealedRef.current) revealedRef.current.classList.add('scanning');

    // Phase 2 — ink develops at 1.2s (plotter sweep complete)
    const t1 = setTimeout(() => {
      if (revealedRef.current) revealedRef.current.classList.add('inked');
      if (flashRef.current)    flashRef.current.classList.add('flashing');
      if (overlayRef.current)  overlayRef.current.classList.add('bp-inked');
    }, 1200);

    // Phase 3 — tagline + cue at 1.75s
    const t2 = setTimeout(() => {
      if (tagRef.current)  tagRef.current.classList.add('is-ready');
      if (cueRef.current)  cueRef.current.classList.add('is-ready');
    }, 1750);

    const onWheel = (e) => { e.preventDefault(); bump(e.deltaY * 0.00085); };
    let touchY = null;
    const onTouchStart = (e) => { touchY = e.touches[0].clientY; };
    const onTouchMove  = (e) => {
      e.preventDefault();
      const y = e.touches[0].clientY;
      if (touchY != null) bump((touchY - y) * 0.0021);
      touchY = y;
    };
    const onKey = (e) => {
      if (['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); bump(0.14); }
      else if (e.key === 'Escape') { progress.current = 1; schedule(); }
    };

    window.addEventListener('wheel',      onWheel,      { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true  });
    window.addEventListener('touchmove',  onTouchMove,  { passive: false });
    window.addEventListener('keydown',    onKey);

    return () => {
      window.removeEventListener('wheel',      onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove',  onTouchMove);
      window.removeEventListener('keydown',    onKey);
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = '';
    };
  }, []);

  const logo = rpdAsset('rpdLogo', 'assets/rpd-logo-dark.png');

  return (
    <div ref={overlayRef} className="intro-overlay" onClick={() => bump(0.16)}>

      {/* Blueprint registration marks */}
      <div className="bp-corner bp-corner--tl" />
      <div className="bp-corner bp-corner--tr" />
      <div className="bp-corner bp-corner--bl" />
      <div className="bp-corner bp-corner--br" />
      <span className="bp-label bp-label--tl">Ref: RPD-2126</span>
      <span className="bp-label bp-label--br">Scale 1:1</span>

      <div ref={groupRef} className="logo-intro-group">
        <div className="logo-stage">

          {/* Ghost — always visible, blueprint-tinted impression */}
          <img className="logo-ghost" src={logo} alt="" draggable="false" />

          {/* Revealed layer — clips L→R, starts cyan, transitions to real colour */}
          <img ref={revealedRef} className="logo-revealed"
            src={logo} alt="Real Power Diesel" draggable="false" />

          {/* Ink wash on completion */}
          <div ref={flashRef} className="ink-flash" />

          {/* Plotter head — cyan vertical glow sweeps L→R */}
          <div ref={plotterRef} className="plotter-head" />

        </div>

        {/* Tagline — fades in after ink settles */}
        <p ref={tagRef} className="logo-tagline">Power Without Compromise</p>
      </div>

      <button ref={cueRef} className="intro-cue"
        onClick={(e) => { e.stopPropagation(); bump(0.16); }}>
        Scroll to Enter
        <span className="cue-chev"><Icon name="chevron-down" size={18} color={accent} /></span>
      </button>

    </div>
  );
}

Object.assign(window, { RevealIntro });
