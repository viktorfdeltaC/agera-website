import { useEffect, useRef, useState } from 'react'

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

function Stars({ count }) {
  return (
    <div style={{ display: 'flex', gap: '3px', marginBottom: '20px' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill={i < count ? '#C0392B' : '#e2e8f0'}>
          <path d="M8 1l1.854 3.756L14 5.517l-3 2.923.708 4.13L8 10.5l-3.708 2.07L5 8.44 2 5.517l4.146-.761z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const timerRef = useRef(null)
  const sectionRef = useRef(null)

  const goTo = (i) => {
    setActive(i)
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setActive(p => (p + 1) % REVIEWS.length), 5000)
  }

  useEffect(() => {
    timerRef.current = setInterval(() => setActive(p => (p + 1) % REVIEWS.length), 5000)
    return () => clearInterval(timerRef.current)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: .1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="referenzen" ref={sectionRef}
             style={{ background: '#fff', padding: '120px 24px', overflow: 'hidden', position: 'relative' }}>

      {/* Background decorative quote */}
      <div style={{
        position: 'absolute', top: '10%', right: '5%',
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(140px, 20vw, 260px)',
        color: 'rgba(45,48,112,.04)',
        lineHeight: 1,
        pointerEvents: 'none',
        userSelect: 'none',
        fontWeight: 700,
      }}>
        "
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '72px' }}>
          <div className="reveal" style={{ marginBottom: '16px' }}>
            <span className="s-label s-label-light">Kundenstimmen</span>
          </div>
          <h2 className="reveal delay-1" style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
            fontWeight: 600,
            letterSpacing: '-.025em',
            lineHeight: 1.1,
            color: '#0f172a',
            marginBottom: '16px',
          }}>
            Was unsere Eigentümer{' '}
            <em style={{ fontStyle: 'italic', color: '#2D3070' }}>sagen.</em>
          </h2>
          <p className="reveal delay-2" style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '1.0625rem',
            color: '#64748b',
            maxWidth: '420px',
            margin: '0 auto',
            lineHeight: 1.7,
          }}>
            Über 340 Bewertungen — hier ein Einblick in die Erfahrungen unserer Kunden.
          </p>
        </div>

        {/* Carousel */}
        <div className="reveal delay-2" style={{ position: 'relative', maxWidth: '860px', margin: '0 auto' }}>

          {/* Track */}
          <div style={{ overflow: 'hidden', borderRadius: '20px' }}>
            <div className="tl-track"
                 style={{ transform: `translateX(-${active * 100}%)` }}>
              {REVIEWS.map((r, i) => (
                <div key={i} style={{
                  minWidth: '100%',
                  padding: '56px 64px',
                  background: 'linear-gradient(145deg, #f8fafc, #fff)',
                  border: '1px solid rgba(45,48,112,.08)',
                  borderRadius: '20px',
                  boxSizing: 'border-box',
                  position: 'relative',
                }}>
                  {/* Large quote mark */}
                  <div style={{
                    position: 'absolute', top: '32px', left: '56px',
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '5rem',
                    color: 'rgba(192,57,43,.12)',
                    lineHeight: 1,
                    fontWeight: 700,
                    pointerEvents: 'none',
                    userSelect: 'none',
                  }}>
                    "
                  </div>

                  <Stars count={r.stars} />

                  <p style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '1.0625rem',
                    color: '#334155',
                    lineHeight: 1.8,
                    marginBottom: '40px',
                    fontStyle: 'italic',
                    maxWidth: '680px',
                    position: 'relative',
                    zIndex: 1,
                  }}>
                    "{r.text}"
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                      width: '48px', height: '48px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #2D3070, #C0392B)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff',
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: '.875rem',
                      flexShrink: 0,
                    }}>
                      {r.initials}
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontWeight: 600,
                        fontSize: '.9375rem',
                        color: '#0f172a',
                        marginBottom: '2px',
                      }}>
                        {r.name}
                      </div>
                      <div style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '.8rem',
                        color: '#94a3b8',
                      }}>
                        {r.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div style={{
            display: 'flex', justifyContent: 'center',
            gap: '10px', marginTop: '32px',
          }}>
            {REVIEWS.map((_, i) => (
              <button key={i} onClick={() => goTo(i)}
                      style={{
                        width: active === i ? '28px' : '8px',
                        height: '8px',
                        borderRadius: '4px',
                        background: active === i
                          ? 'linear-gradient(90deg, #2D3070, #C0392B)'
                          : 'rgba(45,48,112,.18)',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        transition: 'all .4s ease',
                      }}
              />
            ))}
          </div>

          {/* Arrow buttons */}
          {[
            { dir: -1, side: 'left' },
            { dir:  1, side: 'right' },
          ].map(({ dir, side }) => (
            <button key={side}
                    onClick={() => goTo((active + dir + REVIEWS.length) % REVIEWS.length)}
                    style={{
                      position: 'absolute',
                      top: '50%', [side]: '-56px',
                      transform: 'translateY(-50%)',
                      width: '44px', height: '44px',
                      borderRadius: '50%',
                      background: '#fff',
                      border: '1px solid rgba(45,48,112,.12)',
                      cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '0 4px 12px rgba(0,0,0,.06)',
                      transition: 'all .3s ease',
                      color: '#2D3070',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = '#2D3070'
                      e.currentTarget.style.color = '#fff'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = '#fff'
                      e.currentTarget.style.color = '#2D3070'
                    }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d={dir === -1 ? 'M10 3L5 8l5 5' : 'M6 3l5 5-5 5'}
                      stroke="currentColor" strokeWidth="1.8"
                      strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
