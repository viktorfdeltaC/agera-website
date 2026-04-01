import { useEffect, useRef } from 'react'

const STEPS = [
  {
    num: '1',
    title: 'Erstgespräch & Analyse',
    desc: 'Wir lernen Ihre Immobilie kennen — Lage, Zustand, aktuelle Verwaltungssituation. Kostenfrei und unverbindlich.',
  },
  {
    num: '2',
    title: 'Individuelles Angebot',
    desc: 'Auf Basis Ihrer Anforderungen erstellen wir ein maßgeschneidertes Angebot mit klarer Leistungsbeschreibung und transparenten Kosten.',
  },
  {
    num: '3',
    title: 'Nahtlose Übernahme',
    desc: 'Wir übernehmen die Verwaltung strukturiert — mit vollständiger Übergabedokumentation, ohne Unterbrechung für Eigentümer oder Mieter.',
  },
  {
    num: '4',
    title: 'Laufende Betreuung',
    desc: 'Fester Ansprechpartner, regelmäßige Berichte, direkter Zugriff auf Ihr Online-Portal — Verwaltung, wie sie sein sollte.',
  },
]

export default function CtaSection() {
  const ref = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: .08 }
    )
    ref.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#f8fafc', padding: '120px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '48px', alignItems: 'end',
          marginBottom: '72px',
          paddingBottom: '48px',
          borderBottom: '1px solid rgba(15,23,42,.07)',
        }}>
          <div className="reveal-left">
            <span className="s-label s-label-light" style={{ marginBottom: '20px', display: 'inline-flex' }}>
              Onboarding
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(1.875rem, 3.5vw, 2.875rem)',
              fontWeight: 600,
              letterSpacing: '-.025em',
              lineHeight: 1.1,
              color: '#0f172a',
              margin: 0,
            }}>
              So funktioniert der{' '}
              <em style={{ fontStyle: 'italic', color: '#2D3070' }}>Einstieg.</em>
            </h2>
          </div>
          <div className="reveal">
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '1rem',
              color: '#64748b',
              lineHeight: 1.75,
              margin: 0,
              maxWidth: '400px',
            }}>
              Der Wechsel zu einem neuen Verwalter klingt aufwändig — wir machen ihn einfach.
              Unser erprobter Prozess sorgt für einen reibungslosen Übergang.
            </p>
          </div>
        </div>

        {/* Steps grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0' }}>
          {STEPS.map((s, i) => (
            <div key={i}
                 className={`reveal delay-${i + 1}`}
                 style={{
                   padding: '0 40px 0 0',
                   borderRight: i < STEPS.length - 1 ? '1px solid rgba(15,23,42,.07)' : 'none',
                   paddingRight: i < STEPS.length - 1 ? '40px' : '0',
                   paddingLeft: i > 0 ? '40px' : '0',
                 }}
            >
              {/* Step number */}
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '3.5rem',
                fontWeight: 400,
                color: 'rgba(15,23,42,.07)',
                lineHeight: 1,
                marginBottom: '24px',
                letterSpacing: '-.04em',
              }}>
                {s.num}
              </div>

              {/* Accent line */}
              <div style={{
                width: '32px', height: '2px',
                background: 'linear-gradient(90deg, #2D3070, #C0392B)',
                borderRadius: '1px',
                marginBottom: '20px',
              }} />

              <h3 style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: '1.125rem',
                fontWeight: 600,
                color: '#0f172a',
                marginBottom: '14px',
                letterSpacing: '-.01em',
                lineHeight: 1.25,
              }}>
                {s.title}
              </h3>

              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '.875rem',
                color: '#64748b',
                lineHeight: 1.75,
                margin: 0,
              }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
