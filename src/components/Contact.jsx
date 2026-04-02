import { useEffect, useRef, useState } from 'react'

const INFO = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 1C6.686 1 4 3.686 4 7c0 4.418 6 12 6 12s6-7.582 6-12c0-3.314-2.686-6-6-6z" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="10" cy="7" r="2" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Adresse',
    value: 'Leopoldstraße 12\n80802 München',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 7l7 5 7-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'E-Mail',
    value: 'info@agera-verwaltung.de',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M2 3.5A1.5 1.5 0 013.5 2h.878c.414 0 .783.254.936.638l1.154 2.885a1.5 1.5 0 01-.343 1.623l-.828.828a10.03 10.03 0 004.73 4.73l.828-.828a1.5 1.5 0 011.623-.343l2.885 1.154c.384.153.638.522.638.936V17.5A1.5 1.5 0 0116.5 19C8.492 19 2 12.508 2 4.5V3.5z" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Telefon',
    value: '+49 89 123 456 789',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Öffnungszeiten',
    value: 'Mo–Fr: 9:00 – 18:00 Uhr',
  },
]

function addRipple(e) {
  const btn = e.currentTarget
  const rect = btn.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height)
  const x = e.clientX - rect.left - size / 2
  const y = e.clientY - rect.top  - size / 2
  const ripple = document.createElement('span')
  ripple.className = 'ripple-circle'
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`
  btn.appendChild(ripple)
  ripple.addEventListener('animationend', () => ripple.remove())
}

function SuccessIcon() {
  return (
    <div style={{
      width: '72px', height: '72px', borderRadius: '50%',
      background: 'linear-gradient(135deg, #2D3070, #C0392B)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      margin: '0 auto 28px',
      boxShadow: '0 12px 32px rgba(192,57,43,.22)',
      animation: 'fadeSlideUp .5s var(--ease-out-expo) both',
    }}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M6 16l8 8L26 8" stroke="#fff" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round"
              className="check-draw" />
      </svg>
    </div>
  )
}

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent]       = useState(false)
  const [sending, setSending] = useState(false)
  const sectionRef            = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: .08 }
    )
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => { setSending(false); setSent(true) }, 1600)
  }

  return (
    <section id="kontakt" ref={sectionRef}
             style={{ background: '#f8fafc', padding: '120px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '48px', alignItems: 'end',
          marginBottom: '72px', paddingBottom: '48px',
          borderBottom: '1px solid rgba(15,23,42,.07)',
        }}>
          <div className="reveal-left">
            <span className="s-label s-label-light" style={{ marginBottom: '20px', display: 'inline-flex' }}>
              Kontakt
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 600,
              letterSpacing: '-.025em', lineHeight: 1.1, color: '#0f172a', margin: 0,
            }}>
              Sprechen wir über{' '}
              <em style={{ fontStyle: 'italic', color: '#2D3070' }}>Ihre Immobilie.</em>
            </h2>
          </div>
          <div className="reveal">
            <p style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: '1rem',
              color: '#64748b', lineHeight: 1.75, margin: 0, maxWidth: '400px',
            }}>
              Kostenlose Erstberatung — kein Risiko, keine versteckten Kosten.
              Wir melden uns innerhalb von 24 Stunden.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '64px', alignItems: 'start' }}>

          {/* Info cards */}
          <div className="reveal-left">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {INFO.map((item, i) => (
                <div key={i}
                     style={{
                       display: 'flex', gap: '16px', alignItems: 'flex-start',
                       padding: '1.25rem 1.5rem', background: '#fff',
                       borderRadius: '14px', border: '1px solid rgba(45,48,112,.07)',
                       boxShadow: '0 2px 8px rgba(0,0,0,.04)',
                       transition: 'transform .3s var(--ease-out-quart), box-shadow .3s ease',
                       cursor: 'default',
                     }}
                     onMouseEnter={e => {
                       e.currentTarget.style.transform = 'translateY(-3px) translateX(4px)'
                       e.currentTarget.style.boxShadow = '0 8px 24px rgba(45,48,112,.1)'
                     }}
                     onMouseLeave={e => {
                       e.currentTarget.style.transform = 'none'
                       e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,.04)'
                     }}
                >
                  <div style={{
                    width: '44px', height: '44px', flexShrink: 0, borderRadius: '10px',
                    background: 'linear-gradient(135deg, rgba(45,48,112,.08), rgba(192,57,43,.06))',
                    border: '1px solid rgba(45,48,112,.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#2D3070',
                    transition: 'background .3s ease, color .3s ease',
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '.72rem', fontWeight: 600, letterSpacing: '.08em',
                      textTransform: 'uppercase', color: '#94a3b8', marginBottom: '4px',
                    }}>
                      {item.label}
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif", fontSize: '.9375rem',
                      color: '#0f172a', lineHeight: 1.55, whiteSpace: 'pre-line',
                    }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="reveal-right">
            <div style={{
              background: '#fff', borderRadius: '20px', padding: '48px',
              border: '1px solid rgba(45,48,112,.07)',
              boxShadow: '0 4px 24px rgba(0,0,0,.06)',
            }}>
              {sent ? (
                <div style={{
                  textAlign: 'center', padding: '40px 0',
                  animation: 'fadeSlideUp .5s var(--ease-out-expo) both',
                }}>
                  <SuccessIcon />
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.875rem', fontWeight: 600,
                    color: '#0f172a', marginBottom: '12px',
                  }}>
                    Vielen Dank!
                  </h3>
                  <p style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: '.9375rem',
                    color: '#64748b', lineHeight: 1.7, maxWidth: '300px', margin: '0 auto',
                  }}>
                    Ihre Anfrage ist eingegangen. Wir melden uns innerhalb von 24 Stunden.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                    <div className="fl-group">
                      <input className="fl-input" type="text" placeholder=" "
                             value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                             required />
                      <label className="fl-label">Ihr Name</label>
                    </div>
                    <div className="fl-group">
                      <input className="fl-input" type="tel" placeholder=" "
                             value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                      <label className="fl-label">Telefon (optional)</label>
                    </div>
                  </div>

                  <div className="fl-group">
                    <input className="fl-input" type="email" placeholder=" "
                           value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                           required />
                    <label className="fl-label">E-Mail-Adresse</label>
                  </div>

                  <div className="fl-group">
                    <textarea className="fl-input" rows={5} placeholder=" "
                              value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                              required />
                    <label className="fl-label ta">Ihre Nachricht</label>
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-grad"
                    onClick={!sending ? addRipple : undefined}
                    style={{
                      width: '100%', padding: '1rem', fontSize: '.9375rem',
                      borderRadius: '10px', position: 'relative', overflow: 'hidden',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                      opacity: sending ? .85 : 1,
                      cursor: sending ? 'wait' : 'pointer',
                      transition: 'opacity .2s ease, transform .2s var(--ease-out-quart), box-shadow .2s ease',
                    }}
                    onMouseEnter={e => { if (!sending) e.currentTarget.style.transform = 'translateY(-2px)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none' }}
                    onMouseDown={e => { e.currentTarget.style.transform = 'scale(0.98)' }}
                    onMouseUp={e => { e.currentTarget.style.transform = 'translateY(-2px)' }}
                  >
                    {sending && <span className="spinner" />}
                    {sending ? 'Wird gesendet…' : 'Anfrage absenden →'}
                  </button>

                  <p style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: '.73rem',
                    color: '#94a3b8', textAlign: 'center', marginTop: '16px', lineHeight: 1.6,
                  }}>
                    Ihre Daten werden vertraulich behandelt und nicht weitergegeben.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
