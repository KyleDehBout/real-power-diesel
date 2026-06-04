// ============================================================
// HERO — three toggleable directions: split | billboard | floor
// Uses the real XCMG XE215C cutout photo as the hero machine.
// ============================================================
function HeroMachine({ anim = 'machineIn', delay = '0.2s', imgStyle, glow = true, shadow = true }) {
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {glow && <div className="hero-glow" />}
      <img src={rpdAsset('heroExcavator', 'assets/hero-excavator.png')} alt="XCMG XE215C Crawler Excavator" className="hero-machine"
        style={{ position: 'relative', zIndex: 2, animation: `${anim} 1.2s var(--ease-out) both`, animationDelay: delay, ...imgStyle }} />
      {shadow && <div className="machine-shadow" style={{ bottom: '8%' }} />}
    </div>
  );
}

function Hero({ direction = 'split', accent = 'var(--rpd-red)', onQuote, onExplore }) {
  const bgRef = React.useRef(null);
  useParallax(bgRef, 0.06);

  const SUB = 'XCMG XE215C and a fleet of excavators, backhoes, rollers and loaders — selected for sustained work under the demands of Caribbean construction.';

  const ctas = (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <MagneticButton variant="primary" onClick={onQuote} icon="arrow-right" accent={accent}>Request a Quote</MagneticButton>
      <MagneticButton variant="secondary" onClick={onExplore} icon="chevron-down">Explore the Machine</MagneticButton>
    </div>
  );

  const tagline = (
    <div className="fade-up" style={{
      fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase',
      letterSpacing: '0.34em', fontSize: 14, color: 'var(--rpd-champagne)',
      display: 'flex', alignItems: 'center', gap: 14,
    }}>
      <span style={{ width: 40, height: 1.5, background: 'var(--rpd-champagne)', opacity: 0.6 }} />
      Power Without Compromise
    </div>
  );

  const Headline = ({ size = 'clamp(56px, 9vw, 132px)', align = 'left' }) => (
    <h1 style={{
      fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase',
      fontSize: size, lineHeight: 0.92, letterSpacing: '-0.015em', color: 'var(--fg)',
      margin: '22px 0 0', textAlign: align,
    }}>
      {['The Machines', 'Jamaica Builds'].map((ln, i) => (
        <span className="line-mask" key={i}><span style={{ animationDelay: `${0.15 + i * 0.12}s` }}>{ln}</span></span>
      ))}
      <span className="line-mask"><span style={{ animationDelay: '0.39s', color: accent }}>On.</span></span>
    </h1>
  );

  const scrollCue = (
    <button onClick={onExplore} className="fade-up" style={{
      position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)',
      background: 'none', border: 'none', cursor: 'pointer',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase',
      letterSpacing: '0.2em', fontSize: 11, color: 'var(--fg-subtle)', zIndex: 5,
    }}>
      Scroll
      <span style={{ display: 'inline-flex', animation: 'fadeUp 1.4s var(--ease-in-out) infinite alternate' }}>
        <Icon name="chevron-down" size={18} color={accent} />
      </span>
    </button>
  );

  const statChip = (
    <div className="reveal-right is-in" style={{ position: 'absolute', right: 'clamp(20px, 4vw, 56px)', bottom: 'clamp(40px,8vh,90px)', zIndex: 6,
      background: 'rgba(13,15,18,0.82)', backdropFilter: 'blur(8px)', border: '1px solid var(--border-strong)', borderLeft: '3px solid ' + accent, padding: '16px 20px' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 32, lineHeight: 1, color: '#fff' }}>21.5-TON</div>
      <div style={{ fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: 11, color: 'var(--fg-muted)', marginTop: 5 }}>XCMG XE215C · Crawler Excavator</div>
    </div>
  );

  const vignette = (
    <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
      background: 'radial-gradient(130% 90% at 50% 8%, transparent 30%, rgba(13,13,13,0.55) 78%, var(--rpd-black) 100%)' }} />
  );

  // ---------------- BILLBOARD ----------------
  if (direction === 'billboard') {
    return (
      <section style={{ position: 'relative', height: '100vh', minHeight: 660, overflow: 'hidden',
        background: 'radial-gradient(90% 70% at 50% 20%, #16273a, var(--rpd-black) 72%)' }}>
        {/* machine fills lower portion, behind text */}
        <div ref={bgRef} style={{ position: 'absolute', left: '50%', bottom: '2%', transform: 'translateX(-50%)', width: 'min(1180px, 96vw)', zIndex: 1, opacity: 0.92 }}>
          <HeroMachine anim="machineRise" delay="0.35s" />
        </div>
        <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
          background: 'radial-gradient(120% 80% at 50% 30%, rgba(13,13,13,0.72) 22%, transparent 60%)' }} />
        {vignette}
        <div style={{ position: 'relative', zIndex: 3, height: '100%', maxWidth: 1200, margin: '0 auto', padding: '0 40px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', textAlign: 'center', gap: 22, paddingTop: 'clamp(110px, 16vh, 200px)' }}>
          {tagline}
          <Headline size="clamp(56px, 10vw, 150px)" align="center" />
          <p className="fade-up" style={{ fontFamily: 'var(--font-body)', fontSize: 19, lineHeight: 1.55, color: 'var(--fg-muted)', maxWidth: 560, marginTop: 4, animationDelay: '0.5s' }}>{SUB}</p>
          <div className="fade-up" style={{ animationDelay: '0.6s' }}>{ctas}</div>
        </div>
        {scrollCue}
      </section>
    );
  }

  // ---------------- FLOOR ----------------
  if (direction === 'floor') {
    return (
      <section style={{ position: 'relative', height: '100vh', minHeight: 700, overflow: 'hidden', background: 'radial-gradient(120% 80% at 50% 0%, #16273a, var(--rpd-black) 70%)' }}>
        <div style={{ position: 'relative', zIndex: 3, maxWidth: 1100, margin: '0 auto', padding: '120px 40px 0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          {tagline}
          <Headline size="clamp(50px, 8.5vw, 120px)" align="center" />
          <div className="fade-up" style={{ animationDelay: '0.6s' }}>{ctas}</div>
        </div>
        {/* perspective floor lines */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0,
          background: 'repeating-linear-gradient(90deg, transparent 0 78px, rgba(245,244,240,0.04) 78px 79px)',
          maskImage: 'linear-gradient(0deg, rgba(0,0,0,0.5), transparent 45%)' }} />
        {/* machine on the floor */}
        <div ref={bgRef} style={{ position: 'absolute', left: '50%', bottom: '4%', transform: 'translateX(-50%)', width: 'min(980px, 90vw)', zIndex: 2 }}>
          <HeroMachine anim="machineRise" delay="0.3s" />
        </div>
        {vignette}
        {scrollCue}
      </section>
    );
  }

  // ---------------- SPLIT (default) ----------------
  return (
    <section className="hero-split" style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden', background: 'var(--rpd-black)',
      display: 'grid', gridTemplateColumns: '1.02fr 0.98fr', alignItems: 'stretch' }}>
      {/* left text */}
      <div style={{ position: 'relative', zIndex: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: 'clamp(90px, 12vh, 150px) clamp(32px, 5vw, 88px) 90px' }}>
        {tagline}
        <Headline />
        <p className="fade-up" style={{ fontFamily: 'var(--font-body)', fontSize: 19, lineHeight: 1.6, color: 'var(--fg-muted)', maxWidth: 480, marginTop: 28, animationDelay: '0.5s' }}>{SUB}</p>
        <div className="fade-up" style={{ marginTop: 38, animationDelay: '0.6s' }}>{ctas}</div>
      </div>
      {/* right machine, floating */}
      <div style={{ position: 'relative', overflow: 'hidden', background: 'radial-gradient(75% 65% at 58% 46%, #1b2d42, var(--rpd-black) 76%)' }}>
        <div ref={bgRef} style={{ position: 'absolute', inset: 0, zIndex: 1, display: 'grid', placeItems: 'center', padding: '0 clamp(16px,3vw,48px)' }}>
          <HeroMachine anim="machineIn" delay="0.25s" />
        </div>
        {/* left fade into the black column */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none',
          background: 'linear-gradient(90deg, var(--rpd-black) 0%, transparent 26%, transparent 80%, rgba(13,13,13,0.35) 100%)' }} />
        {statChip}
      </div>
      {scrollCue}
    </section>
  );
}

Object.assign(window, { Hero });
