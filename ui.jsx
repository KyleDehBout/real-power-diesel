// ============================================================
// RPD shared UI — icons, magnetic button, plate placeholder,
// reveal + countup hooks, logo mark.
// Exported to window for cross-file use.
// ============================================================

// ---- Lucide icon wrapper ----
function Icon({ name, size = 20, color, strokeWidth = 2, style }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const host = ref.current;
    if (!host || !window.lucide) return;
    host.innerHTML = '';
    const i = document.createElement('i');
    i.setAttribute('data-lucide', name);
    host.appendChild(i);
    window.lucide.createIcons();
    const svg = host.querySelector('svg');
    if (svg) {
      svg.setAttribute('width', size);
      svg.setAttribute('height', size);
      svg.setAttribute('stroke-width', strokeWidth);
    }
  }, [name, size, strokeWidth]);
  return <span ref={ref} style={{ display: 'inline-flex', color: color || 'inherit', width: size, height: size, ...style }} />;
}

function Eyebrow({ children, color = 'var(--rpd-red)', style }) {
  return (
    <span style={{
      fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase',
      letterSpacing: '0.18em', fontSize: 13, color, display: 'inline-flex', alignItems: 'center', gap: 10, ...style,
    }}>
      <span style={{ width: 26, height: 2, background: color, display: 'inline-block' }} />
      {children}
    </span>
  );
}

// ---- Magnetic button: lerp-spring pull, press scale, reduced-motion safe ----
function MagneticButton({ children, variant = 'primary', size = 'lg', onClick, icon = 'arrow-right', accent, style }) {
  const ref = React.useRef(null);
  const [hover, setHover] = React.useState(false);
  const ACC = accent || 'var(--rpd-red)';
  const prefersReduced = React.useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const lerp = React.useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: null });
  const pressedRef = React.useRef(false);
  const tickRef = React.useRef(null);

  tickRef.current = () => {
    const p = lerp.current;
    p.x += (p.tx - p.x) * 0.15;
    p.y += (p.ty - p.y) * 0.15;
    const el = ref.current;
    if (!el) { p.raf = null; return; }
    const sc = pressedRef.current ? ' scale(0.97)' : '';
    el.style.transform = `translate(${p.x}px, ${p.y}px)${sc}`;
    const inner = el.querySelector('.mb-inner');
    if (inner) inner.style.transform = `translate(${p.x * 0.35}px, ${p.y * 0.35}px)`;
    if (Math.abs(p.tx - p.x) > 0.05 || Math.abs(p.ty - p.y) > 0.05) {
      p.raf = requestAnimationFrame(() => tickRef.current());
    } else {
      p.x = p.tx; p.y = p.ty;
      el.style.transform = `translate(${p.x}px, ${p.y}px)${sc}`;
      p.raf = null;
    }
  };

  const startLerp = () => {
    if (!lerp.current.raf) lerp.current.raf = requestAnimationFrame(() => tickRef.current());
  };

  React.useEffect(() => () => { if (lerp.current.raf) cancelAnimationFrame(lerp.current.raf); }, []);

  const onMove = (e) => {
    if (prefersReduced.current) return;
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    lerp.current.tx = (e.clientX - r.left - r.width / 2) * 0.28;
    lerp.current.ty = (e.clientY - r.top - r.height / 2) * 0.4;
    startLerp();
  };

  const reset = () => {
    lerp.current.tx = 0; lerp.current.ty = 0;
    pressedRef.current = false;
    startLerp();
    setHover(false);
  };

  const pad = size === 'lg' ? '18px 34px' : '13px 24px';
  const fs = size === 'lg' ? 16 : 14;
  const variants = {
    primary: { background: ACC, color: '#fff', boxShadow: hover ? '0 14px 40px rgba(204,0,0,0.45)' : 'var(--shadow-red)' },
    secondary: { background: 'transparent', color: 'var(--fg)', border: '1.5px solid var(--border-strong)' },
    ghost: { background: 'transparent', color: 'var(--rpd-champagne)' },
  };
  return (
    <button ref={ref} onClick={onClick}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={reset}
      onMouseDown={() => { pressedRef.current = true; startLerp(); }}
      onMouseUp={() => { pressedRef.current = false; startLerp(); }}
      style={{
        position: 'relative', border: 'none', cursor: 'pointer',
        padding: 0, background: 'transparent',
        transition: 'box-shadow 0.3s var(--ease-out)',
        ...style,
      }}>
      <span className="mb-inner" style={{
        display: 'inline-flex', alignItems: 'center', gap: 11,
        fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase',
        letterSpacing: '0.12em', fontSize: fs, padding: pad,
        borderRadius: 'var(--radius-sm)', whiteSpace: 'nowrap',
        transition: 'transform 0.25s var(--ease-out), background 0.25s var(--ease-out), border-color 0.25s var(--ease-out)',
        ...variants[variant],
        ...(hover && variant === 'secondary' ? { borderColor: 'var(--fg)', background: 'rgba(245,244,240,0.05)' } : {}),
        ...(hover && variant === 'ghost' ? { color: '#fff' } : {}),
      }}>
        {children}
        {icon && (
          <span style={{ display: 'inline-flex', transform: hover ? 'translateX(4px)' : 'none', transition: 'transform 0.3s var(--ease-out)' }}>
            <Icon name={icon} size={fs + 1} strokeWidth={2.4} />
          </span>
        )}
      </span>
    </button>
  );
}

// ---- Machine plate placeholder (premium, swappable) ----
function Plate({ height = 200, glyph = 'truck', tag = 'Equipment Photo', children, className = '', style, hazard = true, scan = false, redRule = true, glyphSize }) {
  return (
    <div className={`plate ${redRule ? 'plate-red-rule' : ''} ${scan ? 'plate-scan' : ''} ${className}`}
      style={{ height, width: '100%', ...style }}>
      {hazard && <div className="plate-hazard" />}
      <div className="plate-glyph">
        <Icon name={glyph} size={glyphSize || Math.min(96, height * 0.32)} strokeWidth={1.25} />
      </div>
      <div className="plate-tag">{tag}</div>
      {children}
    </div>
  );
}

// ---- Reveal hook: adds .is-in when element scrolls into view ----
function useRevealRoot() {
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

// ---- Count-up: animates a number when it enters view ----
function CountUp({ to, suffix = '', prefix = '', dur = 1600, style }) {
  const ref = React.useRef(null);
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    let done = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting && !done) {
          done = true;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / dur);
            const e = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(to * e));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, dur]);
  return <span ref={ref} style={style}>{prefix}{val}{suffix}</span>;
}

// ---- Parallax: translateY based on scroll, factor small ----
function useParallax(ref, factor = 0.12) {
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2 - window.innerHeight / 2;
        el.style.transform = `translateY(${center * -factor}px)`;
        raf = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [factor]);
}

// ---- Resource resolver: prefers inlined blobs (standalone build), else path ----
function rpdAsset(id, path) {
  return (typeof window !== 'undefined' && window.__resources && window.__resources[id]) || path;
}

// ---- RPD logo — real artwork, dark-ready (transparent, recolored) ----
const RPD_AMBER = '#E9A621';
function RPDLogo({ height = 46, style }) {
  return (
    <img src={rpdAsset('rpdLogo', 'assets/rpd-logo-dark.png')} alt="Real Power Diesel"
      style={{ height, width: 'auto', display: 'block', ...style }} />
  );
}

Object.assign(window, { Icon, Eyebrow, MagneticButton, Plate, useRevealRoot, CountUp, useParallax, RPDLogo, RPD_AMBER, rpdAsset });
