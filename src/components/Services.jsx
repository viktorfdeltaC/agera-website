import { useEffect, useRef } from 'react'

const SVCS = [
  {
    num: '01',
    icon: '🏗️',
    title: 'WEG-Verwaltung',
    tag: 'Wohnungseigentum',
    desc: 'Rechtssichere Verwaltung von Wohnungseigentümergemeinschaften — von der Vorbereitung der Eigentümerversammlung bis zur lückenlosen Beschlusssammlung und Jahresabrechnung.',
    details: ['Eigentümerversammlungen', 'Beschlusssammlung', 'Jahresabrechnungen', 'Rücklagenmanagement'],
  },
  {
    num: '02',
    icon: '💼',
    title: 'Mietverwaltung',
    tag: 'Wohnraum & Gewerbe',
    desc: 'Vollständige kaufmännische und technische Betreuung Ihrer Mietobjekte: Mieterinkasso, Betriebskostenabrechnung, Leerstandsmanagement und Mieterkorrespondenz aus einer Hand.',
    details: ['Mieterinkasso', 'Betriebskosten', 'Leerstandsmanagement', 'Mieterkorrespondenz'],
  },
  {
    num: '03',
    icon: '⚙️',
    title: 'Technisches Management',
    tag: 'Instandhaltung & Sanierung',
    desc: 'Von der Schadensaufnahme bis zur vollständigen Maßnahmenüberwachung — wir koordinieren Instandhaltung, Handwerker und Sanierungsprojekte professionell für Sie.',
    details: ['Schadensaufnahme', 'Handwerkerkoordination', 'Wartungsmanagement', 'Sanierungsbegleitung'],
  },
  {
    num: '04',
    icon: '📊',
    title: 'Portfolio-Beratung',
    tag: 'Strategie & Rendite',
    desc: 'Strategische Analyse Ihres Immobilienbestands mit Fokus auf Renditeoptimierung, nachhaltige Wertsteigerung und langfristige Portfolioplanung — individuell auf Ihre Ziele abgestimmt.',
    details: ['Renditeanalyse', 'Wertsteigerungspotenzial', 'Portfolioplanung', 'Marktbewertung'],
  },
]

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: .08, rootMargin: '0px 0px -40px 0px' }
    )
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="leistungen" ref={sectionRef}
             style={{ background: '#fff', padding: '120px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header row */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '48px', alignItems: 'end',
          marginBottom: '72px',
          paddingBottom: '48px',
          borderBottom: '1px solid rgba(15,23,42,.07)',
        }}>
          <div className="reveal-left">
            <span className="s-label s-label-light" style={{ marginBottom: '20px', display: 'inline-flex' }}>
              Leistungen
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 600,
              letterSpacing: '-.025em',
              lineHeight: 1.1,
              color: '#0f172a',
              margin: 0,
            }}>
              Was wir für Sie{' '}
              <em style={{ fontStyle: 'italic', color: '#2D3070' }}>leisten.</em>
            </h2>
          </div>
          <div className="reveal">
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '1rem',
              color: '#64748b',
              lineHeight: 1.75,
              margin: 0,
              maxWidth: '420px',
            }}>
              Wir bieten alle Dienstleistungen rund um die professionelle Immobilienverwaltung —
              einzeln oder als Gesamtpaket, je nach Ihrem Bedarf.
            </p>
          </div>
        </div>

        {/* Services list */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {SVCS.map((s, i) => (
            <div key={i}
                 className={`reveal delay-${i + 1}`}
                 style={{
                   display: 'grid',
                   gridTemplateColumns: '72px 1fr 1.1fr auto',
                   gap: '32px',
                   alignItems: 'center',
                   padding: '36px 0',
                   borderBottom: i < SVCS.length - 1 ? '1px solid rgba(15,23,42,.06)' : 'none',
                   transition: 'background .3s ease',
                   borderRadius: '8px',
                   cursor: 'default',
                 }}
                 onMouseEnter={e => e.currentTarget.style.background = 'rgba(45,48,112,.025)'}
                 onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* Number */}
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '2rem',
                fontWeight: 400,
                color: 'rgba(15,23,42,.1)',
                letterSpacing: '-.03em',
                lineHeight: 1,
              }}>
                {s.num}
              </div>

              {/* Title + tag */}
              <div>
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '.68rem', fontWeight: 600,
                  letterSpacing: '.1em', textTransform: 'uppercase',
                  color: '#C0392B',
                  display: 'block', marginBottom: '8px',
                }}>
                  {s.tag}
                </span>
                <h3 style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.375rem', fontWeight: 600,
                  color: '#0f172a', margin: 0,
                  letterSpacing: '-.01em',
                }}>
                  {s.title}
                </h3>
              </div>

              {/* Description */}
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '.875rem',
                color: '#64748b',
                lineHeight: 1.75,
                margin: 0,
              }}>
                {s.desc}
              </p>

              {/* Detail tags */}
              <div style={{
                display: 'flex', flexDirection: 'column', gap: '6px',
                alignItems: 'flex-end', minWidth: '160px',
              }}>
                {s.details.map((d, j) => (
                  <span key={j} style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '.7rem',
                    color: '#94a3b8',
                    background: '#f8fafc',
                    border: '1px solid rgba(15,23,42,.06)',
                    borderRadius: '4px',
                    padding: '3px 10px',
                    whiteSpace: 'nowrap',
                  }}>
                    {d}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
