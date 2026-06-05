// ============================================================
// MARQUEE + STATS + PARTS & 24/7 SUPPORT
// ============================================================
function Marquee({ accent }) {
  const items = ['Excavators', 'Backhoe Loaders', 'Rollers', 'Front End Loaders', 'Genuine Parts', '24/7 Field Support', 'Jamaica-Proven'];
  const row = [...items, ...items];
  return (
    <div style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--rpd-black)', padding: '20px 0' }}>
      <div className="marquee">
        <div className="marquee-track">
          {row.map((t, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 56,
              fontFamily: 'var(--font-display)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em',
              fontSize: 26, color: i % 2 ? 'var(--fg-subtle)' : 'var(--fg)' }}>
              {t}
              <span style={{ width: 7, height: 7, background: accent, display: 'inline-block', transform: 'rotate(45deg)' }} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stats({ accent }) {
  const stats = [
    { to: 20, suffix: '+', l: 'Years In Jamaica' },
    { to: 350, suffix: '+', l: 'Units Delivered' },
    { to: 14, suffix: '', l: 'Parishes Served' },
    { to: 24, suffix: '/7', l: 'Parts & Support' },
  ];
  return (
    <section style={{ background: accent }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }} className="stats-grid">
        {stats.map((s, i) => (
          <div key={s.l} className="reveal" style={{ '--d': `${i * 55}ms`, padding: 'clamp(30px,4vw,46px) clamp(20px,3vw,34px)', borderLeft: i ? '1px solid rgba(255,255,255,0.18)' : 'none' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(40px,5vw,58px)', lineHeight: 1, color: '#fff' }}>
              <CountUp to={s.to} suffix={s.suffix} />
            </div>
            <div style={{ fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: 12, color: 'rgba(255,255,255,0.88)', marginTop: 10 }}>{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const POINTER_FINE = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function SupportCard({ icon, title, body, accent, delay }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div className="reveal" style={{ '--d': `${delay}ms`,
      background: hover ? 'var(--navy-700)' : 'var(--bg-raised)', border: `1px solid ${hover ? accent : 'var(--border)'}`,
      padding: 'clamp(24px,3vw,32px)',
      transition: 'background var(--dur-slow) var(--ease-out), border-color var(--dur-slow) var(--ease-out), transform var(--dur-slow) var(--ease-out)',
      transform: hover ? 'translateY(-6px)' : 'none', position: 'relative', overflow: 'hidden' }}
      onMouseEnter={() => POINTER_FINE && setHover(true)} onMouseLeave={() => setHover(false)}>
      <div style={{ width: 52, height: 52, display: 'grid', placeItems: 'center', background: hover ? accent : 'rgba(204,0,0,0.12)',
        border: `1px solid ${hover ? accent : 'rgba(204,0,0,0.4)'}`, marginBottom: 22,
        transition: 'background var(--dur-slow) var(--ease-out), border-color var(--dur-slow) var(--ease-out), transform var(--dur-slow) var(--ease-out)',
        transform: hover ? 'rotate(-6deg) scale(1.06)' : 'none' }}>
        <Icon name={icon} size={26} color={hover ? '#fff' : accent} strokeWidth={2} />
      </div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, textTransform: 'uppercase', fontSize: 22, color: 'var(--fg)', margin: '0 0 10px' }}>{title}</h3>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.6, color: 'var(--fg-muted)', margin: 0 }}>{body}</p>
      <div style={{ position: 'absolute', right: -20, bottom: -20, width: 90, height: 90,
        background: 'repeating-linear-gradient(135deg, var(--rpd-champagne) 0 6px, transparent 6px 12px)',
        opacity: hover ? 0.12 : 0.05, transition: 'opacity var(--dur-slow)', maskImage: 'linear-gradient(135deg, transparent, #000)' }} />
    </div>
  );
}

function Support({ accent, onQuote }) {
  const cards = [
    { icon: 'cog', title: 'Genuine Parts', body: 'OEM-grade parts held in-island for the equipment we sell. Filters, undercarriage, hydraulics — in stock, not back-ordered.' },
    { icon: 'wrench', title: 'Field Service', body: 'Factory-trained technicians who come to the site. Scheduled servicing and emergency repair across the parishes.' },
    { icon: 'clock', title: '24/7 Response', body: 'Downtime costs money. Our parts and support line runs around the clock, every day of the year.' },
    { icon: 'shield-check', title: 'Inspected & Backed', body: 'Every unit is inspected and site-ready before it leaves. Documented history, warranty options available.' },
  ];
  return (
    <section id="support" style={{ background: 'linear-gradient(180deg, var(--rpd-navy), #16263a)', padding: 'clamp(80px,12vh,140px) clamp(24px,5vw,64px)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div className="reveal" style={{ maxWidth: 680, marginBottom: 'clamp(40px,6vh,64px)' }}>
          <Eyebrow color="var(--rpd-champagne)">Parts &amp; Support</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', fontSize: 'clamp(38px,5.5vw,68px)', lineHeight: 0.96, color: 'var(--fg)', margin: '16px 0 18px' }}>
            We Keep It Running.
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 19, lineHeight: 1.6, color: 'var(--fg-muted)', margin: 0 }}>
            Buying the machine is the start. Real Power Diesel stands behind every unit with parts, service and support built for the realities of a Jamaican job site.
          </p>
        </div>
        <div className="support-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18 }}>
          {cards.map((c, i) => <SupportCard key={c.title} {...c} accent={accent} delay={i * 90} />)}
        </div>
        <div className="reveal" style={{ marginTop: 'clamp(40px,6vh,60px)', display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap',
          background: 'rgba(8,8,10,0.4)', border: '1px solid var(--border)', borderLeft: '3px solid ' + accent, padding: '22px 26px' }}>
          <Icon name="phone" size={22} color={accent} />
          <div style={{ flex: 1, minWidth: 220 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, textTransform: 'uppercase', fontSize: 20, color: 'var(--fg)' }}>Need Parts Or A Tech On Site?</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--fg-muted)', marginTop: 2 }}>Our support line is open 24 hours, every day.</div>
          </div>
          <MagneticButton size="md" variant="primary" onClick={onQuote} icon="arrow-right" accent={accent}>Talk to RPD</MagneticButton>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Marquee, Stats, Support });
