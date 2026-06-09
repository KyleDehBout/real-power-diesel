// ============================================================
// FEATURED MACHINE — deep-dive stage with animated hotspots,
// click-to-open spec popups, and a working model switcher.
// ============================================================
const RPD_MACHINES = [
  {
    id: 'xe215c', model: 'XCMG XE215C', cat: 'Crawler Excavator', tag: 'In Stock', brand: 'XCMG', glyph: 'truck',
    img: 'assets/hero-excavator.png',
    blurb: '21.5-ton crawler excavator powered by a turbocharged Isuzu 6-cylinder diesel. 149 kN bucket breakout and 6.66 m dig depth — built for sustained Jamaican site work.',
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
    id: 'xc740k', model: 'XCMG XC740K', cat: 'Skid-Steer Loader', tag: 'In Stock', brand: 'XCMG', glyph: 'truck',
    img: 'assets/xc740k-loader.jpg', removeBg: true, bgErase: [{ x: 0, y: 0, w: 0.38, h: 0.25 }],
    blurb: 'Compact 3-ton K-series skid-steer loader with zero-radius spot turning and hydrostatic transmission. 750 kg rated load and 3.88 m max lift height — compatible with dozens of international quick-change attachments for digging, loading, handling and grading across any Jamaican job site.',
    specs: [
      { k: 'Rated Load', v: '750 kg', n: 48 },
      { k: 'Engine Power', v: '40 kW (54 hp)', n: 32 },
      { k: 'Max Lift Height', v: '3.88 m', n: 62 },
      { k: 'Max Speed', v: '14.3 km/h', n: 58 },
    ],
    hotspots: [
      { x: 14, y: 66, t: 'Bucket & Attachments', d: '0.45 m³ quick-change bucket delivers ≥ 18 kN breakout force. International-standard coupler — swap to auger, pallet fork, sweeper, or grapple without tools.' },
      { x: 36, y: 36, t: 'Lift Arms', d: 'High-strength steel lift arms reach 3.88 m max operating height and 2.38 m unloading height — suited for loading trucks and clearing stockpiles.' },
      { x: 62, y: 26, t: 'Operator Cab', d: 'Large-space K-series cab with pilot hydraulic and multifunction electronic controls. Full ROPS protection; cab tilts back at a large angle for fast engine access.' },
      { x: 83, y: 54, t: 'Hydrostatic Drive', d: 'Closed hydrostatic transmission with zero-radius spot turning. Two-speed changeover reaches 14.3 km/h — maximum agility on tight Kingston job sites.' },
    ],
  },
  {
    id: 'lw600kn', model: 'XCMG LW600KN', cat: 'Wheel Loader', tag: 'In Stock', brand: 'XCMG', glyph: 'truck',
    img: 'assets/lw600kn-loader.jpg', removeBg: true, bgErase: [{ x: 0, y: 0, w: 0.38, h: 0.25 }],
    blurb: 'Heavy-duty 20-ton wheel loader rated at 6,000 kg operating load. A 178 kW engine delivers 205 kN breakout force for demanding dig-and-load cycles, while the electronic control counter-shaft transmission and 34 km/h top speed keep cycle times tight on large Jamaican earthmoving and infrastructure sites.',
    specs: [
      { k: 'Rated Load', v: '6,000 kg', n: 65 },
      { k: 'Engine Power', v: '178 kW', n: 84 },
      { k: 'Breakout Force', v: '205 kN', n: 78 },
      { k: 'Top Speed', v: '34 km/h', n: 70 },
    ],
    hotspots: [
      { x: 82, y: 58, t: 'Bucket', d: '3.0–4.5 m³ general-purpose bucket with 205 kN breakout force. Raised to 3,170–3,750 mm dump clearance for loading trucks and stockpile work.' },
      { x: 54, y: 44, t: 'Lift Arms', d: 'Parallel-lift Z-bar boom linkage maintains bucket angle throughout the full lift arc — critical for material handling without spillage at height.' },
      { x: 32, y: 24, t: 'Operator Cab', d: 'Spacious ROPS/FOPS cab with wide-angle visibility, ergonomic pilot controls, and a three-stage air filter designed for Jamaican dust and harsh-environment sites.' },
      { x: 10, y: 52, t: 'Powertrain', d: 'Shanxi SC11CB240 engine at 178 kW, paired with an electronic-control counter-shaft transmission. Double-pump confluence/distribution prioritises steering for safe articulated control.' },
    ],
  },
  {
    id: 'xs113', model: 'XCMG XS113', cat: 'Single Drum Roller', tag: 'In Stock', brand: 'XCMG', glyph: 'truck',
    img: 'assets/xs113-roller.jpg', removeBg: true,
    blurb: '10-ton single drum vibratory roller built for compaction of base layers, sub-base, and rock fill. Cummins-powered with a closed hydrostatic drive and XCMG\'s "Three Centers in One" homogeneous compaction technology for uniform results across roads, dams, and industrial sites.',
    specs: [
      { k: 'Operating Weight', v: '10,800 kg', n: 54 },
      { k: 'Engine Power', v: '93 kW (126 hp)', n: 50 },
      { k: 'Exciting Force', v: '240 kN', n: 72 },
      { k: 'Max Gradeability', v: '45%', n: 68 },
    ],
    hotspots: [
      { x: 22, y: 72, t: 'Vibratory Drum', d: 'Steel front drum with double frequency (30 / 35 Hz) and double amplitude (1.8 / 0.9 mm). Delivers up to 240 kN exciting force for deep layer compaction.' },
      { x: 62, y: 22, t: 'Operator Cab', d: 'ROPS-certified cab with panoramic visibility. Controls the closed hydrostatic drive system — two speed ranges up to 10.8 km/h.' },
      { x: 76, y: 38, t: 'Cummins Engine', d: 'Dongfeng Cummins 4BTAA3.9 turbocharged engine — 93 kW at 2,200 rpm. Large power reserve and low fuel consumption with a 240 L tank.' },
      { x: 80, y: 76, t: 'Drive Axle & Tyres', d: 'Heavy-duty wet drive axle with 23.1×26 tyres at 150–170 kPa. 45% theoretical gradeability and 6,800 mm minimum turning radius.' },
    ],
  },
];

function MachineImg({ m, style }) {
  const rawSrc = rpdAsset(m.id, m.img);
  const [src, setSrc] = React.useState(rawSrc);

  React.useEffect(() => {
    if (!m.removeBg) { setSrc(rawSrc); return; }
    let cancelled = false;

    fetch(rawSrc)
      .then(r => r.blob())
      .then(blob => createImageBitmap(blob))
      .then(bitmap => {
        if (cancelled) return;
        const W = bitmap.width, H = bitmap.height;
        const canvas = document.createElement('canvas');
        canvas.width = W; canvas.height = H;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(bitmap, 0, 0);

        const id = ctx.getImageData(0, 0, W, H);
        const d = id.data;
        for (let i = 0; i < d.length; i += 4) {
          const min = Math.min(d[i], d[i+1], d[i+2]);
          if (min > 228) { d[i+3] = 0; }
          else if (min > 180) { d[i+3] = Math.round(255 * (1 - (min - 180) / 48)); }
        }
        ctx.putImageData(id, 0, 0);

        if (m.bgErase) {
          for (const r of m.bgErase) {
            ctx.clearRect(r.x * W, r.y * H, r.w * W, r.h * H);
          }
        }

        const vis = ctx.getImageData(0, 0, W, H).data;
        let x0 = W, x1 = 0, y0 = H, y1 = 0;
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            if (vis[(y * W + x) * 4 + 3] > 16) {
              if (x < x0) x0 = x; if (x > x1) x1 = x;
              if (y < y0) y0 = y; if (y > y1) y1 = y;
            }
          }
        }
        const pad = 24;
        x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad);
        x1 = Math.min(W, x1 + pad);  y1 = Math.min(H, y1 + pad);

        const cw = x1 - x0, ch = y1 - y0;
        const out = document.createElement('canvas');
        out.width = cw; out.height = ch;
        out.getContext('2d').drawImage(canvas, x0, y0, cw, ch, 0, 0, cw, ch);
        if (!cancelled) setSrc(out.toDataURL('image/png'));
      })
      .catch(() => {});

    return () => { cancelled = true; };
  }, [rawSrc, m.removeBg]);

  return <img src={src} alt={m.model} style={style} />;
}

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
        <div style={{ position: 'absolute', inset: 0, background: accent, transform: `scaleX(${w / 100})`, transformOrigin: 'left', transition: 'transform 1s var(--ease-out)' }} />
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
                  transition: 'background var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out), color var(--dur-base) var(--ease-out)',
                }}>{mm.model}</button>
              );
            })}
          </div>
        </div>

        {/* stage + spec sheet */}
        <div className="feat-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 28, alignItems: 'stretch' }}>
          {/* stage */}
          <div className="reveal-scale" style={{ position: 'relative' }}>
            <div key={m.id} className="plate plate-red-rule plate-scan" style={{ minHeight: 460, height: '100%', position: 'relative' }}>
              <div className="plate-hazard" />
              {m.img ? (
                <MachineImg m={m} style={{ position: 'absolute', inset: 0, margin: 'auto', width: '90%', height: '80%', objectFit: 'contain', zIndex: 1, filter: 'drop-shadow(0 26px 44px rgba(0,0,0,0.55))' }} />
              ) : (
                <div className="plate-glyph"><Icon name={m.glyph} size={170} strokeWidth={1.25} /></div>
              )}
              <div className="plate-tag">{m.cat} · {m.brand || 'XCMG'}</div>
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
