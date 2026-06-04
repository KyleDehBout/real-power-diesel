// ============================================================
// APP — header, scroll progress, composition, tweaks
// ============================================================
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroDirection": "split",
  "accent": "#CC0000",
  "showMarquee": true,
  "intro": true
}/*EDITMODE-END*/;

function ScrollProgress({ accent }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, zIndex: 60, background: 'transparent', pointerEvents: 'none' }}>
      <div ref={ref} style={{ height: '100%', background: accent, transformOrigin: '0 50%', transform: 'scaleX(0)', boxShadow: '0 0 12px ' + accent }} />
    </div>
  );
}

function Header({ accent, onQuote }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [['Machine', '#featured'], ['Support', '#support'], ['Contact', '#contact']];
  const go = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
  };
  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 55,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: scrolled ? '12px clamp(20px,5vw,48px)' : '20px clamp(20px,5vw,48px)',
      background: scrolled ? 'rgba(10,11,13,0.86)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: `1px solid ${scrolled ? 'var(--border)' : 'transparent'}`,
      transition: 'all var(--dur-slow) var(--ease-out)',
    }}>
      <a href="#top" onClick={(e) => go(e, 'body')} style={{ cursor: 'pointer', display: 'inline-flex' }}><RPDLogo height={scrolled ? 42 : 50} /></a>
      <nav style={{ display: 'flex', alignItems: 'center', gap: 'clamp(18px,3vw,38px)' }} className="main-nav">
        {links.map(([l, href]) => (
          <a key={l} href={href} onClick={(e) => go(e, href)} style={{
            fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.14em',
            fontSize: 14, color: 'var(--fg-subtle)', cursor: 'pointer', transition: 'color var(--dur-base)',
            position: 'relative', padding: '4px 0',
          }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--fg)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--fg-subtle)'}>{l}</a>
        ))}
        <MagneticButton size="md" variant="primary" onClick={onQuote} icon="arrow-right" accent={accent}>Request a Quote</MagneticButton>
      </nav>
    </header>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [quoteOpen, setQuoteOpen] = React.useState(false);
  const [introDone, setIntroDone] = React.useState(!t.intro || (typeof window !== 'undefined' && window.__RPD_NO_INTRO));
  const siteRef = React.useRef(null);
  const accent = t.accent;

  useRevealRoot();

  const openQuote = () => setQuoteOpen(true);
  const scrollToFeatured = () => {
    const el = document.querySelector('#featured');
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: 'smooth' });
  };

  // re-run reveal when hero direction changes (DOM swaps)
  React.useEffect(() => {
    const id = setTimeout(() => {
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92) el.classList.add('is-in');
      });
    }, 50);
    return () => clearTimeout(id);
  }, [t.heroDirection]);

  const showIntro = t.intro && !introDone;

  return (
    <div id="top" style={{ background: 'var(--rpd-black)', '--accent': accent }}>
      <div
        ref={siteRef}
        className="site-wrap"
        style={showIntro ? { transform: 'scale(1.16)', opacity: 0 } : undefined}
      >
        <ScrollProgress accent={accent} />
        <Header accent={accent} onQuote={openQuote} />

        <Hero key={t.heroDirection} direction={t.heroDirection} accent={accent} onQuote={openQuote} onExplore={scrollToFeatured} />

        {t.showMarquee && <Marquee accent={accent} />}
        <Featured accent={accent} onQuote={openQuote} />
        <Stats accent={accent} />
        <Support accent={accent} onQuote={openQuote} />
        <CTABand accent={accent} onQuote={openQuote} />
        <div id="contact" />
        <Footer accent={accent} onQuote={openQuote} />
      </div>

      {showIntro && (
        <RevealIntro accent={accent} siteRef={siteRef} onDone={() => setIntroDone(true)} />
      )}

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} accent={accent} />

      <TweaksPanel>
        <TweakSection label="Hero Direction" />
        <TweakRadio label="Layout" value={t.heroDirection}
          options={['split', 'billboard', 'floor']}
          onChange={(v) => setTweak('heroDirection', v)} />
        <TweakSection label="Brand Accent" />
        <TweakColor label="Accent color" value={t.accent}
          options={['#CC0000', '#E9A621', '#E8D9B0', '#324B63']}
          onChange={(v) => setTweak('accent', v)} />
        <TweakSection label="Details" />
        <TweakToggle label="Scrolling brand strip" value={t.showMarquee}
          onChange={(v) => setTweak('showMarquee', v)} />
        <TweakToggle label="Reveal intro" value={t.intro}
          onChange={(v) => { setTweak('intro', v); setIntroDone(!v); }} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
