// ============================================================
// QUOTE MODAL (working, validated) + CTA BAND + FOOTER
// ============================================================
function FormField({ label, type = 'text', value, onChange, options, placeholder, error, full }) {
  const [focus, setFocus] = React.useState(false);
  const ctrl = {
    width: '100%', background: 'var(--bg-inset)',
    border: `1px solid ${error ? 'var(--red-400)' : focus ? 'var(--rpd-red)' : 'var(--border-strong)'}`,
    boxShadow: focus ? '0 0 0 3px rgba(204,0,0,0.18)' : 'none',
    borderRadius: 'var(--radius-sm)', padding: '12px 14px', color: 'var(--fg)',
    fontFamily: 'var(--font-body)', fontSize: 15, outline: 'none',
    transition: 'border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
  };
  return (
    <label style={{ display: 'block', gridColumn: full ? '1 / -1' : 'auto' }}>
      <span style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-condensed)', fontWeight: 600,
        textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: 11, color: error ? 'var(--red-400)' : 'var(--fg-muted)', marginBottom: 7 }}>
        {label}{error && <span style={{ textTransform: 'none', letterSpacing: 0 }}>{error}</span>}
      </span>
      {options ? (
        <select style={ctrl} value={value} onChange={onChange} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : type === 'textarea' ? (
        <textarea rows={3} style={{ ...ctrl, resize: 'vertical' }} placeholder={placeholder} value={value} onChange={onChange} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} />
      ) : (
        <input type={type} style={ctrl} placeholder={placeholder} value={value} onChange={onChange} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} />
      )}
    </label>
  );
}

function QuoteModal({ open, onClose, accent, presetModels }) {
  const [f, setF] = React.useState({ name: '', company: '', phone: '', email: '', equip: 'Excavators', msg: '' });
  const [errs, setErrs] = React.useState({});
  const [sent, setSent] = React.useState(false);
  const set = (k) => (e) => setF(p => ({ ...p, [k]: e.target.value }));

  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  React.useEffect(() => { if (open) { setSent(false); setErrs({}); } }, [open]);

  if (!open) return null;

  const validate = () => {
    const e = {};
    if (!f.name.trim()) e.name = 'Required';
    if (!f.phone.trim() && !f.email.trim()) { e.phone = 'Phone or email'; e.email = 'Phone or email'; }
    if (f.email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = 'Invalid email';
    setErrs(e);
    return Object.keys(e).length === 0;
  };
  const submit = () => { if (validate()) setSent(true); };

  const equipOptions = ['Excavators', 'Backhoe Loaders', 'Rollers', 'Front End Loaders', 'Parts & Service', 'Not Sure Yet'];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '26px 28px 0' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', fontSize: 12, color: accent }}>{sent ? 'Received' : 'Request a Quote'}</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', fontSize: 30, lineHeight: 1, color: 'var(--fg)', margin: '8px 0 0' }}>
              {sent ? 'We\u2019ll Be In Touch' : 'Tell Us The Job'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: '1px solid var(--border-strong)', cursor: 'pointer', color: 'var(--fg-muted)', width: 38, height: 38, display: 'grid', placeItems: 'center', borderRadius: 'var(--radius-sm)' }}>
            <Icon name="x" size={18} />
          </button>
        </div>

        {sent ? (
          <div style={{ padding: '24px 28px 34px', textAlign: 'center' }}>
            <div style={{ width: 72, height: 72, margin: '14px auto 22px', display: 'grid', placeItems: 'center', background: 'rgba(204,0,0,0.12)', border: '1px solid ' + accent, borderRadius: '50%', animation: 'popIn 0.4s var(--ease-out) both' }}>
              <Icon name="check" size={34} color={accent} strokeWidth={2.4} />
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 17, lineHeight: 1.6, color: 'var(--fg-muted)', maxWidth: 380, margin: '0 auto 26px' }}>
              Thanks, {f.name.split(' ')[0] || 'there'}. Your request is logged. An RPD specialist will reach out about <strong style={{ color: 'var(--fg)' }}>{f.equip.toLowerCase()}</strong> shortly.
            </p>
            <MagneticButton size="md" variant="secondary" onClick={onClose} icon="arrow-right">Back to Site</MagneticButton>
          </div>
        ) : (
          <div style={{ padding: '22px 28px 30px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <FormField label="Name" value={f.name} onChange={set('name')} placeholder="Your name" error={errs.name} />
              <FormField label="Company" value={f.company} onChange={set('company')} placeholder="Company / site" />
              <FormField label="Phone" type="tel" value={f.phone} onChange={set('phone')} placeholder="+1 876 …" error={errs.phone} />
              <FormField label="Email" type="email" value={f.email} onChange={set('email')} placeholder="you@company.com" error={errs.email} />
              <FormField label="Equipment Interest" value={f.equip} onChange={set('equip')} options={equipOptions} full />
              <FormField label="What does the job demand?" type="textarea" value={f.msg} onChange={set('msg')} placeholder="Terrain, timeline, budget — anything that helps us match the machine." full />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginTop: 22, flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--fg-subtle)', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Icon name="lock" size={14} /> No obligation. We reply within one business day.
              </span>
              <MagneticButton size="md" variant="primary" onClick={submit} icon="arrow-right" accent={accent}>Send Request</MagneticButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CTABand({ accent, onQuote }) {
  const ref = React.useRef(null);
  useParallax(ref, 0.05);
  return (
    <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--rpd-black)', padding: 'clamp(90px,14vh,160px) clamp(24px,5vw,64px)' }}>
      <div ref={ref} style={{ position: 'absolute', right: '-6%', bottom: '-6%', width: 'min(820px, 70vw)', zIndex: 0, opacity: 0.16 }}>
        <img src={rpdAsset('heroExcavator', 'assets/hero-excavator.png')} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
      </div>
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'radial-gradient(100% 100% at 50% 50%, rgba(13,13,13,0.6), var(--rpd-black))' }} />
      <div className="reveal" style={{ position: 'relative', zIndex: 2, maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <Eyebrow color={accent} style={{ justifyContent: 'center' }}>Power Without Compromise</Eyebrow>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', fontSize: 'clamp(44px,8vw,104px)', lineHeight: 0.92, letterSpacing: '-0.015em', color: 'var(--fg)', margin: '20px 0 24px' }}>
          Tell Us What<br />The Job Demands.
        </h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 19, lineHeight: 1.6, color: 'var(--fg-muted)', maxWidth: 540, margin: '0 auto 38px' }}>
          We match equipment to terrain, timeline and budget. Talk to RPD directly — no obligation.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <MagneticButton size="lg" variant="primary" onClick={onQuote} icon="arrow-right" accent={accent}>Request a Quote</MagneticButton>
        </div>
      </div>
    </section>
  );
}

function Footer({ accent, onQuote }) {
  const cols = [
    { h: 'Equipment', items: ['Excavators', 'Backhoe Loaders', 'Rollers', 'Front End Loaders'] },
    { h: 'Company', items: ['About RPD', 'Parts & Service', 'Coverage', 'Contact'] },
  ];
  return (
    <footer style={{ background: '#08080a', borderTop: '1px solid var(--border)', padding: 'clamp(56px,8vh,84px) clamp(24px,5vw,64px) 32px' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr', gap: 40, paddingBottom: 48, borderBottom: '1px solid var(--border)' }}>
          <div>
            <RPDLogo height={76} />
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.6, color: 'var(--fg-muted)', margin: '22px 0 0', maxWidth: 280 }}>
              Heavy equipment distribution and sales for the Jamaican construction sector. Kingston, Jamaica.
            </p>
          </div>
          {cols.map(c => (
            <div key={c.h}>
              <div style={{ fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', fontSize: 12, color: 'var(--fg-subtle)', marginBottom: 16 }}>{c.h}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {c.items.map(it => (
                  <a key={it} href="#" onClick={(e) => e.preventDefault()} style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--fg-muted)', transition: 'color var(--dur-base)' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--rpd-champagne)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--fg-muted)'}>{it}</a>
                ))}
              </div>
            </div>
          ))}
          <div>
            <div style={{ fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', fontSize: 12, color: 'var(--fg-subtle)', marginBottom: 16 }}>Get In Touch</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              {[['phone', '+1 (876) 555-0100'], ['mail', 'sales@realpowerdiesel.com'], ['map-pin', 'Kingston, Jamaica']].map(([ic, tx]) => (
                <div key={tx} style={{ display: 'flex', alignItems: 'center', gap: 11, fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--fg-muted)' }}>
                  <Icon name={ic} size={16} color={accent} /> {tx}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 22 }}>
              <MagneticButton size="md" variant="primary" onClick={onQuote} icon="arrow-right" accent={accent}>Request a Quote</MagneticButton>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, paddingTop: 24 }}>
          <span style={{ fontFamily: 'var(--font-condensed)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.22em', fontSize: 12, color: accent }}>Power Without Compromise.</span>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--fg-subtle)' }}>© 2026 Real Power Diesel. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { QuoteModal, CTABand, Footer });
