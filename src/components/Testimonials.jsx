import { useEffect, useRef, useState, useCallback } from 'react'

const REVIEWS = [
  {
    name: 'Dr. Markus Hofmann',
    role: 'Eigentümer, WEG Schwabing',
    stars: 5,
    text: 'Agera verwaltet unsere Anlage seit über 4 Jahren — seit dem ersten Tag läuft alles reibungslos. Eigentümerversammlungen werden professionell vorbereitet, Abrechnungen sind transparent und termingerecht. Ein verlässlicher Partner.',
    initials: 'MH',
  },
  {
    name: 'Sabine Berger',
    role: 'Immobilieninvestorin, München',
    stars: 5,
    text: 'Was mich an Agera überzeugt, ist die Kombination aus persönlichem Ansprechpartner und moderner Technologie. Ich sehe alle Zahlen meines Portfolios in Echtzeit — das war bei meiner vorherigen Verwaltung undenkbar.',
    initials: 'SB',
  },
  {
    name: 'Thomas & Julia Reiter',
    role: 'Kapitalanleger, Bogenhausen',
    stars: 5,
    text: 'Nach einem Verwalterwechsel waren wir skeptisch, aber Agera hat uns sofort überzeugt. Reaktionszeiten unter 24 Stunden, proaktive Kommunikation und ein echtes Verständnis für unsere Ziele als Eigentümer.',
    initials: 'TR',
  },
]

const INTERVAL = 5000

function Stars({ count }) {
  return (
    <div style={{ display: 'flex', gap: '3px', marginBottom: '20px' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16"
             fill={i < count ? '#C0392B' : '#e2e8f0'}
             style={{ transition: 'fill .2s ease', transitionDelay: `${i * 0.05}s` }}>
          <path d="M8 1l1.854 3.756L14 5.517l-3 2.923.708 4.13L8 10.5l-3.708 2.07L5 8.44 2 5.517l4.146-.761z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive]         = useState(0)
  const [progKey, setProgKey]       = useState(0)   // remount progress bar to restart animation
  const [paused, setPaused]         = useState(false)
  const [transitioning, setTrans]   = useState(false)
  const timerRef = useRef(null)
  const sectionRef = useRef(null)

  const goTo = useCallback((i) => {
    if (i === active) return
    setTrans(true)
    setTimeout(() => {
      setActive(i)
      setProgKey(k => k + 1)
      setTrans(false)
    }, 220)
  }, [active])

  const advance = useCallback(() => {
    goTo((active + 1) % REVIEWS.length)
  }, [active, goTo])

  // Auto-play
  useEffect(() => {
    if (paused) return
    timerRef.current = setTimeout(advance, INTERVAL)
    return () => clearTimeout(timerRef.current)
  }, [advance, paused, progKey])

  // Scroll reveal
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: .1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const manualGo = (i) => {
    clearTimeout(timerRef.current)
    setPaused(false)
    goTo(i)
    setProgKey(k => k + 1)
  }

  const r = REVIEWS[active]

  return (
    <section id="referenzen" ref={sectionRef}
             style={{ background: '#fff', padding: '120px 24px', overflow: 'hidden', position: 'relative' }}>

      {/* Decorative quote watermark */}
      <div style={{
        position: 'absolute', top: '8%', right: '4%',
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(120px, 18vw, 240px)',
        color: 'rgba(45,48,112,.04)',
        lineHeight: 1, pointerEvents: 'none', userSelect: 'none', fontWeight: 700,
      }}>
        "
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>

        {/* Header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '48px', alignItems: 'end',
          marginBottom: '72px', paddingBottom: '48px',
          borderBottom: '1px solid rgba(15,23,42,.07)',
        }}>
          <div className="reveal-left">
            <span className="s-label s-label-light" style={{ marginBottom: '20px', display: 'inline-flex' }}>
              Kundenstimmen
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 600,
              letterSpacing: '-.025em', lineHeight: 1.1, color: '#0f172a', margin: 0,
            }}>
              Was Eigentümer{' '}
              <em style={{ fontStyle: 'italic', color: '#2D3070' }}>berichten.</em>
            </h2>
          </div>
          <div className="reveal">
            <p style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: '1rem',
              color: '#64748b', lineHeight: 1.75, margin: 0, maxWidth: '400px',
            }}>
              Über 340 verifizierte Bewertungen — hier ein Einblick in die Erfahrungen unserer Kunden.
            </p>
          </div>
        </div>

        {/* Review display */}
        <div className="reveal"
             onMouseEnter={() => setPaused(true)}
             onMouseLeave={() => setPaused(false)}>

          {/* Content with crossfade */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr auto',
            gap: '80px', alignItems: 'start', marginBottom: '48px',
          }}>
            {/* Quote */}
            <div style={{
              opacity: transitioning ? 0 : 1,
              transform: transitioning ? 'translateY(10px)' : 'translateY(0)',
              transition: 'opacity .22s var(--ease-out-quart), transform .22s var(--ease-out-quart)',
            }}>
              {/* Opening mark */}
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '4rem', color: 'rgba(192,57,43,.15)',
                lineHeight: .8, fontWeight: 700, marginBottom: '12px',
                userSelect: 'none',
              }}>
                "
              </div>

              <Stars count={r.stars} />

              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '1.125rem', color: '#334155',
                lineHeight: 1.8, margin: '0 0 36px',
                fontStyle: 'italic', maxWidth: '640px',
              }}>
                {r.text}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #2D3070, #C0392B)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700, fontSize: '.875rem', flexShrink: 0,
                }}>
                  {r.initials}
                </div>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: '.9375rem', color: '#0f172a', marginBottom: '2px' }}>
                    {r.name}
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.8rem', color: '#94a3b8' }}>
                    {r.role}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '8px' }}>
              {REVIEWS.map((rev, i) => (
                <button key={i} onClick={() => manualGo(i)}
                        style={{
                          background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                          display: 'flex', alignItems: 'center', gap: '12px',
                          opacity: active === i ? 1 : .35,
                          transition: 'opacity .3s ease',
                        }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
                    background: active === i
                      ? 'linear-gradient(135deg, #2D3070, #C0392B)'
                      : '#e2e8f0',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: active === i ? '#fff' : '#94a3b8',
                    fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: '.7rem',
                    transition: 'background .3s ease, color .3s ease',
                  }}>
                    {rev.initials}
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.75rem', fontWeight: 600, color: '#0f172a', whiteSpace: 'nowrap' }}>
                      {rev.name.split(' ')[0]}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Progress track */}
          <div style={{
            height: '2px', background: 'rgba(15,23,42,.06)',
            borderRadius: '1px', overflow: 'hidden',
          }}>
            <div
              key={`${progKey}-${paused}`}
              className="tl-progress"
              style={{
                animationDuration: `${INTERVAL}ms`,
                animationPlayState: paused ? 'paused' : 'running',
              }}
            />
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginTop: '16px',
          }}>
            {/* Dot nav */}
            <div style={{ display: 'flex', gap: '8px' }}>
              {REVIEWS.map((_, i) => (
                <button key={i} onClick={() => manualGo(i)}
                        style={{
                          width: active === i ? '24px' : '7px',
                          height: '7px', borderRadius: '4px',
                          background: active === i
                            ? 'linear-gradient(90deg, #2D3070, #C0392B)'
                            : 'rgba(45,48,112,.15)',
                          border: 'none', cursor: 'pointer', padding: 0,
                          transition: 'width .4s var(--ease-out-expo), background .3s ease',
                        }}
                />
              ))}
            </div>
            {/* Pause hint */}
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.7rem', color: '#cbd5e1' }}>
              {paused ? 'Pausiert' : `Weiter in ${INTERVAL / 1000}s`}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
