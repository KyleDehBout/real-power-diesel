// ============================================================
// FEATURED MACHINE — deep-dive stage with animated hotspots,
// click-to-open spec popups, and a working model switcher.
// ============================================================
const RPD_MACHINES = [
  {
    id: 'xe215c', model: 'XCMG XE215C', cat: 'Crawler Excavator', tag: 'In Stock', glyph: 'truck',
    img: 'assets/hero-excavator.png',
    blurb: '21.5-ton crawler excavator powered by a turbocharged Isuzu 6-cylinder diesel. 149 kN bucket breakout and 6.66 m dig depth — built for sustained Caribbean site work.',
    specs: [
      { k: 'Operating Weight', v: '21,500 kg', n: 86 },
      { k: 'Engine Power', v: '128.5 kW', n: 74 },
      { k: 'Max Dig Depth', v: '6.66 m', n: 80 },
      { k: 'Bucket Capacity', v: '1.0 m³', n: 55 },
    ],
    hotspots: [
      { x: 38, y: 28, t: 'Boom & Arm', d: 'Reinforced boom and arm geometry — 149 kN bucket and 111 kN arm digging force.' },
      { x: 80, y: 56, t: 'Operator Cab', d: 'Sealed cab with pilot controls, full visibility and a 13.2 rpm swing.' },
      { x: 66, y: 84, t: 'Undercarriage', d: 'Crawler tracks rated to 198 kN max tractive force; 5.5 / 3.3 km/h travel.' },
      { x: 13, y: 54, t: 'Bucket', d: '1.0 m³ general-purpose bucket. 9.93 m max reach, 6.8 m dump height.' },
    ],
  },
  {
    id: 'komatsu', model: 'Komatsu PC210', cat: 'Excavator', tag: 'In Stock', glyph: 'truck',
    blurb: '21-ton class excavator tuned for fuel efficiency and high breakout force on long-running site work.',
    specs: [
      { k: 'Operating Weight', v: '22,000 kg', n: 90 },
      { k: 'Net Power', v: '158 hp', n: 90 },
      { k: 'Max Dig Depth', v: '6.62 m', n: 78 },
      { k: 'Bucket Capacity', v: '0.93 m³', n: 50 },
    ],
    hotspots: [
      { x: 32, y: 28, t: 'Arm', d: 'High-tensile arm geometry for maximum reach and breakout.' },
      { x: 60, y: 42, t: 'Cab', d: 'Wide-view cab with rollover protection structure.' },
      { x: 48, y: 73, t: 'Tracks', d: 'Heavy-duty undercarriage with sealed lubricated track.' },
      { x: 18, y: 58, t: 'Bucket', d: 'Severe-duty bucket option for rock and demolition.' },
    ],
  },
  {
    id: 'jcb', model: 'JCB 3CX', cat: 'Backhoe Loader', tag: 'New Arrival', glyph: 'truck',
    blurb: 'The site all-rounder. Front loader and rear backhoe in one 4WD machine — dig, load, lift and backfill.',
    specs: [
      { k: 'Operating Weight', v: '8,070 kg', n: 40 },
      { k: 'Net Power', v: '74 hp', n: 44 },
      { k: 'Max Dig Depth', v: '5.46 m', n: 64 },
      { k: 'Loader Capacity', v: '1.0 m³', n: 54 },
    ],
    hotspots: [
      { x: 22, y: 44, t: 'Loader Arm', d: 'Front loader with parallel-lift for level load carrying.' },
      { x: 54, y: 36, t: 'Cab', d: '360° visibility cab, single-lever powershift controls.' },
      { x: 78, y: 50, t: 'Backhoe', d: 'Extending dipper backhoe for deeper, further trenching.' },
      { x: 48, y: 76, t: '4WD Drive', d: 'Four-wheel drive and steer for traction on rough ground.' },
    ],
  },
];

function SpecBar({ k, v, n, delay, accent }) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => {
      es.forEach(e => { if (e.isIntersecting) { setTimeout(() => setW(n), delay); io.unobserve(e.target); } });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [n, delay]);
  return (
    <div ref={ref} style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
        <span style={{ fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: 12, color: 'var(--fg-muted)' }}>{k}</span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 19, color: 'var(--fg)' }}>{v}</span>
      </div>
      <div style={{ height: 3, background: 'rgba(245,244,240,0.1)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, width: w + '%', background: accent, transition: 'width 1s var(--ease-out)' }} />
      </div>
    </div>
  );
}

function Featured({ accent = 'var(--rpd-red)', onQuote }) {
  const [mi, setMi] = React.useState(0);
  const [active, setActive] = React.useState(null); // active hotspot index
  const m = RPD_MACHINES[mi];

  const switchTo = (i) => { setMi(i); setActive(null); };

  return (
    <section id="featured" style={{ background: 'linear-gradient(180deg, var(--rpd-black), #0b1018 60%, var(--rpd-black))', padding: 'clamp(80px,12vh,140px) clamp(24px,5vw,64px)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        {/* header */}
        <div className="reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24, marginBottom: 40 }}>
          <div>
            <Eyebrow color={accent}>Featured Machine</Eyebrow>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', fontSize: 'clamp(38px,5.5vw,68px)', lineHeight: 0.96, color: 'var(--fg)', margin: '16px 0 0' }}>
              Explore Every Detail
            </h2>
          </div>
          {/* model switcher */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {RPD_MACHINES.map((mm, i) => {
              const on = i === mi;
              return (
                <button key={mm.id} onClick={() => switchTo(i)} style={{
                  fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em',
                  fontSize: 13, padding: '10px 16px', cursor: 'pointer', borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${on ? accent : 'var(--border-strong)'}`,
                  background: on ? accent : 'transparent', color: on ? '#fff' : 'var(--fg-muted)',
                  transition: 'all var(--dur-base) var(--ease-out)',
                }}>{mm.model}</button>
              );
            })}
          </div>
        </div>

        {/* stage + spec sheet */}
        <div className="feat-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 28, alignItems: 'stretch' }}>
          {/* stage */}
          <div key={m.id} className="reveal-scale" style={{ position: 'relative' }}>
            <div className="plate plate-red-rule plate-scan" style={{ minHeight: 460, height: '100%', position: 'relative' }}>
              <div className="plate-hazard" />
              {m.img ? (
                <img src={rpdAsset('heroExcavator', m.img)} alt={m.model} style={{ position: 'absolute', inset: 0, margin: 'auto', width: '90%', height: '80%', objectFit: 'contain', zIndex: 1, filter: 'drop-shadow(0 26px 44px rgba(0,0,0,0.55))' }} />
              ) : (
                <div className="plate-glyph"><Icon name={m.glyph} size={170} strokeWidth={1.25} /></div>
              )}
              <div className="plate-tag">{m.cat} · {m.img ? 'XCMG' : 'Photo'}</div>
              {/* badge */}
              <div style={{ position: 'absolute', top: 16, left: 16, zIndex: 5,
                fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em',
                fontSize: 12, padding: '6px 12px', background: accent, color: '#fff' }}>{m.tag}</div>
              <div style={{ position: 'absolute', top: 16, right: 16, zIndex: 5, textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26, color: '#fff', lineHeight: 1 }}>{m.model}</div>
              </div>
              {/* hotspots */}
              {m.hotspots.map((h, i) => (
                <div key={i} className={`hotspot ${active === i ? 'is-active' : ''}`} style={{ left: h.x + '%', top: h.y + '%' }}
                  onClick={() => setActive(active === i ? null : i)}>
                  <span className="hotspot-dot" />
                  {active === i && (
                    <div className="spec-pop" style={{
                      left: h.x > 60 ? 'auto' : 34, right: h.x > 60 ? 34 : 'auto',
                      top: h.y > 60 ? 'auto' : 0, bottom: h.y > 60 ? 0 : 'auto',
                    }} onClick={(e) => e.stopPropagation()}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                        <span style={{ fontFamily: 'var(--font-condensed)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: 13, color: accent }}>{h.t}</span>
                        <button onClick={() => setActive(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--fg-subtle)', display: 'inline-flex' }}><Icon name="x" size={15} /></button>
                      </div>
                      <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.5, color: 'var(--fg-muted)' }}>{h.d}</p>
                    </div>
                  )}
                </div>
              ))}
              {/* hint */}
              <div style={{ position: 'absolute', bottom: 14, left: 16, zIndex: 5, display: 'flex', alignItems: 'center', gap: 8,
                fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: 11, color: 'var(--fg-subtle)' }}>
                <span style={{ width: 9, height: 9, borderRadius: '50%', background: accent, boxShadow: '0 0 0 3px rgba(204,0,0,0.3)' }} />
                Tap the points to inspect
              </div>
            </div>
          </div>

          {/* spec sheet */}
          <div className="reveal-right" style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)', borderTop: '3px solid ' + accent, padding: 'clamp(24px,3vw,34px)', display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: 12, color: 'var(--rpd-champagne)' }}>{m.cat} · Spec Sheet</span>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.6, color: 'var(--fg-muted)', margin: '14px 0 26px' }}>{m.blurb}</p>
            <div key={m.id + '-specs'}>
              {m.specs.map((s, i) => <SpecBar key={s.k} {...s} delay={i * 120} accent={accent} />)}
            </div>
            <div style={{ marginTop: 'auto', paddingTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <MagneticButton size="md" variant="primary" onClick={onQuote} icon="arrow-right" accent={accent}>Request Price</MagneticButton>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: 12, color: 'var(--fg-subtle)' }}>
                <Icon name="shield-check" size={16} color={accent} /> Inspected & Site-Ready
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Featured, RPD_MACHINES });
