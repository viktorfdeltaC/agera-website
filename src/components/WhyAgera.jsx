import { useEffect, useRef } from 'react'

const TIMELINE = [
  { year: '2006', text: 'Gründung von Agera Hausverwaltung in München' },
  { year: '2010', text: 'Expansion auf über 500 verwaltete Einheiten' },
  { year: '2015', text: 'Launch der eigenen digitalen Verwaltungsplattform' },
  { year: '2020', text: 'Auszeichnung als Top-Hausverwaltung Bayern' },
  { year: '2024', text: 'Über 1.250 Einheiten unter professioneller Betreuung' },
]

const VALUES = [
  {
    title: 'Transparenz',
    desc: 'Echtzeit-Berichte, direkter Portalzugang und verständliche Abrechnungen — Sie wissen immer, was mit Ihrer Immobilie passiert.',
  },
  {
    title: 'Verlässlichkeit',
    desc: 'Feste Ansprechpartner, verbindliche Reaktionszeiten und ein eingespieltes Team. Kein Call-Center, kein anonymes Ticketsystem.',
  },
  {
    title: 'Rechtssicherheit',
    desc: 'Aktuelles WEG-Recht, DSGVO-konforme Datenhaltung, lückenlose Dokumentation aller Beschlüsse und Vorgänge.',
  },
]

export default function WhyAgera() {
  const ref = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: .08, rootMargin: '0px 0px -40px 0px' }
    )
    ref.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="ueber-uns" ref={ref}
             style={{ background: '#0f172a', padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>

      {/* Subtle decorative blobs */}
      <div style={{
        position: 'absolute', top: '-60px', right: '-60px',
        width: '480px', height: '480px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(45,48,112,.25) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-40px', left: '-40px',
        width: '320px', height: '320px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(192,57,43,.1) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>

        {/* Header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '48px', alignItems: 'end',
          marginBottom: '72px',
          paddingBottom: '48px',
          borderBottom: '1px solid rgba(255,255,255,.07)',
        }}>
          <div className="reveal-left">
            <span className="s-label s-label-dark" style={{ marginBottom: '20px', display: 'inline-flex' }}>
              Über Agera
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 600,
              letterSpacing: '-.025em',
              lineHeight: 1.1,
              color: '#fff',
              margin: 0,
            }}>
              Vertrauen durch{' '}
              <em style={{ fontStyle: 'italic', color: '#a5b4fc' }}>Kompetenz.</em>
            </h2>
          </div>
          <div className="reveal">
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '1rem',
              color: 'rgba(255,255,255,.45)',
              lineHeight: 1.8,
              margin: 0,
              maxWidth: '420px',
            }}>
              Seit 2006 verwalten wir Immobilien mit einem klaren Versprechen:
              Transparenz, Verlässlichkeit und persönliche Betreuung.
              Nicht als anonymes Unternehmen — als echter Partner.
            </p>
          </div>
        </div>

        {/* Two-column: values + timeline */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>

          {/* Left — values */}
          <div className="reveal-left">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {VALUES.map((v, i) => (
                <div key={i} style={{
                  padding: '32px 0',
                  borderBottom: i < VALUES.length - 1 ? '1px solid rgba(255,255,255,.07)' : 'none',
                }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    marginBottom: '12px',
                  }}>
                    <div style={{
                      width: '6px', height: '6px', borderRadius: '50%',
                      background: 'linear-gradient(135deg, #a5b4fc, #C0392B)',
                      flexShrink: 0,
                    }} />
                    <h3 style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: '1.1875rem',
                      fontWeight: 600,
                      color: '#fff',
                      margin: 0,
                      letterSpacing: '-.01em',
                    }}>
                      {v.title}
                    </h3>
                  </div>
                  <p style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '.9rem',
                    color: 'rgba(255,255,255,.42)',
                    lineHeight: 1.75,
                    margin: '0 0 0 18px',
                  }}>
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Rating */}
            <div style={{
              marginTop: '40px',
              padding: '24px',
              background: 'rgba(255,255,255,.05)',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,.08)',
              display: 'flex', gap: '20px', alignItems: 'center',
            }}>
              <div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '3rem', fontWeight: 500,
                  letterSpacing: '-.04em', color: '#fff', lineHeight: 1,
                }}>
                  4.9<span style={{ color: '#C0392B', fontSize: '1.75rem' }}>★</span>
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.78rem', color: 'rgba(255,255,255,.3)', marginTop: '4px' }}>
                  340+ Kundenbewertungen
                </div>
              </div>
              <div style={{
                borderLeft: '1px solid rgba(255,255,255,.08)',
                paddingLeft: '20px',
              }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.85rem', color: 'rgba(255,255,255,.5)', lineHeight: 1.6 }}>
                  „Schnelle Reaktionszeiten, immer erreichbar, faire Konditionen."
                </div>
              </div>
            </div>
          </div>

          {/* Right — timeline */}
          <div className="reveal-right">
            <h3 style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '.7rem', fontWeight: 600,
              letterSpacing: '.1em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,.3)',
              marginBottom: '40px',
            }}>
              Unsere Geschichte
            </h3>

            <div style={{ position: 'relative', paddingLeft: '28px' }}>
              <div className="tl-line" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {TIMELINE.map((t, i) => (
                  <div key={i}
                       className={`reveal delay-${i + 1}`}
                       style={{
                         display: 'flex', gap: '20px', alignItems: 'flex-start',
                         paddingBottom: i < TIMELINE.length - 1 ? '32px' : '0',
                       }}>
                    <div className="tl-dot" style={{ marginLeft: '-34px', marginTop: '5px' }} />
                    <div>
                      <span style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: '1.125rem',
                        fontWeight: 600,
                        color: '#C0392B',
                        display: 'block',
                        marginBottom: '6px',
                        letterSpacing: '-.01em',
                      }}>
                        {t.year}
                      </span>
                      <p style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '.9rem',
                        color: 'rgba(255,255,255,.5)',
                        lineHeight: 1.65, margin: 0,
                      }}>
                        {t.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
