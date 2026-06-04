// ============================================================
// REVEAL INTRO — ported from the `reveal-text` component to the
// site's React+Babel stack (no framer-motion / Tailwind).
//   • letters spring/scale in, staggered
//   • hover reveals a machined-steel fill clipped to each glyph
//   • a one-shot red sweep crosses the title after entrance
//   • scrolling dollies/zooms INTO the "O" of POWER, crossfading
//     through to the live site behind it
// ============================================================

// Machined-steel fill texture (clipped to the glyph on hover) — solid,
// industrial, on-brand. No external photography needed.
const STEEL_FILL =
  'radial-gradient(120% 130% at 18% 0%, rgba(204,0,0,0.55), transparent 52%),' +
  'repeating-linear-gradient(102deg, #2d3845 0 3px, #1c2734 3px 6px),' +
  'linear-gradient(158deg, #3a4756 0%, #1b2a3b 48%, #0c141d 100%)';

function IntroLetter({ ch, index, accent, onEnter, onLeave }) {
  // a space keeps word rhythm without a hoverable glyph
  if (ch === ' ') return <span style={{ display: 'inline-block', width: '0.34em' }} />;
  return (
    <span
      className="intro-letter"
      style={{ animationDelay: (index * 0.06) + 's' }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <span className="il-base">{ch}</span>
      <span className="il-steel" style={{ backgroundImage: STEEL_FILL }}>{ch}</span>
    </span>
  );
}

// words: array of { text, focus? }  — focus marks the letter we zoom into
function RevealIntro({ accent = 'var(--rpd-red)', siteRef, onDone }) {
  const overlayRef = React.useRef(null);
  const groupRef = React.useRef(null);
  const targetRef = React.useRef(null);   // the focal "O" glyph
  const cueRef = React.useRef(null);
  const tagRef = React.useRef(null);
  const progress = React.useRef(0);
  const finished = React.useRef(false);
  const rafPending = React.useRef(false);

  const WORDS = [
    { text: 'REAL' },
    { text: 'POWER', focus: 1 },  // the O
    { text: 'DIESEL' },
  ];

  // responsive type size per line
  const SIZE = 'clamp(58px, 13.5vw, 188px)';

  const reduced = typeof window !== 'undefined' &&
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- map scroll progress (0..1) to the zoom/crossfade ----
  const apply = () => {
    rafPending.current = false;
    const p = progress.current;
    const group = groupRef.current;
    const overlay = overlayRef.current;
    const site = siteRef && siteRef.current;
    const target = targetRef.current;
    if (!group || !overlay) return;

    // transform-origin sits on the focal letter so we dive through it
    if (target) {
      const gr = group.getBoundingClientRect();
      const tr = target.getBoundingClientRect();
      const ox = ((tr.left + tr.width / 2) - gr.left) / gr.width * 100;
      const oy = ((tr.top + tr.height / 2) - gr.top) / gr.height * 100;
      group.style.transformOrigin = ox + '% ' + oy + '%';
    }

    const ez = Math.pow(p, 2.35);                 // accelerate into the letter
    group.style.transform = 'scale(' + (1 + ez * 30) + ')';
    group.style.opacity = String(p < 0.46 ? 1 : Math.max(0, 1 - (p - 0.46) / 0.44));

    // overlay backdrop dissolves in the back half
    const bg = p < 0.55 ? 1 : Math.max(0, 1 - (p - 0.55) / 0.45);
    overlay.style.backgroundColor = 'rgba(13,13,13,' + bg + ')';

    if (cueRef.current) cueRef.current.style.opacity = p > 0.015 ? '0' : '';
    if (tagRef.current) tagRef.current.style.opacity = p > 0.015 ? '0' : '';

    // site behind: ease from a slight zoom-in to rest, fading up
    if (site) {
      const s = 1.16 - 0.16 * Math.min(1, p / 0.96);
      site.style.transform = 'scale(' + s + ')';
      site.style.opacity = String(Math.min(1, Math.max(0, (p - 0.3) / 0.55)));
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
    // reduced motion → skip straight to the site
    if (reduced) { finish(); return; }

    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    const onWheel = (e) => { e.preventDefault(); bump(e.deltaY * 0.00085); };
    let touchY = null;
    const onTouchStart = (e) => { touchY = e.touches[0].clientY; };
    const onTouchMove = (e) => {
      e.preventDefault();
      const y = e.touches[0].clientY;
      if (touchY != null) bump((touchY - y) * 0.0021);
      touchY = y;
    };
    const onKey = (e) => {
      if (['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); bump(0.14); }
      else if (e.key === 'Escape') { progress.current = 1; schedule(); }
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKey);

    // entrance: reveal cue + wipe the baseline rule once letters have landed
    const total = (WORDS.reduce((n, w) => n + w.text.length, 0)) * 0.06 + 0.66;
    const readyT = setTimeout(() => {
      if (cueRef.current) cueRef.current.classList.add('is-ready');
      if (tagRef.current) tagRef.current.classList.add('is-ready');
    }, total * 1000);
    const sweepT = setTimeout(() => {
      if (groupRef.current) groupRef.current.classList.add('intro-sweeping');
    }, (total - 0.12) * 1000);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
      clearTimeout(readyT); clearTimeout(sweepT);
      document.body.style.overflow = '';
    };
  }, []);

  // global letter index so the stagger flows across all words
  let li = -1;

  return (
    <div ref={overlayRef} className="intro-overlay" onClick={() => bump(0.16)}>
      <div ref={tagRef} className="intro-tag">Power Without Compromise</div>

      <div ref={groupRef} className="intro-group" style={{ fontSize: SIZE }}>
        {WORDS.map((w, wi) => (
          <div className="intro-line" key={wi}>
            {w.text.split('').map((ch, ci) => {
              li += 1;
              const isFocus = w.focus === ci;
              return (
                <span key={ci} ref={isFocus ? targetRef : null} style={{ display: 'inline-block' }}>
                  <IntroLetter ch={ch} index={li} accent={accent} />
                </span>
              );
            })}
          </div>
        ))}
        <div className="intro-rule" />
      </div>

      <button ref={cueRef} className="intro-cue" onClick={(e) => { e.stopPropagation(); bump(0.16); }}>
        Scroll to Enter
        <span className="cue-chev"><Icon name="chevron-down" size={18} color={accent} /></span>
      </button>
    </div>
  );
}

Object.assign(window, { RevealIntro });
