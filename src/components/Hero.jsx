import { useEffect, useRef, useState } from 'react'

function ParticleCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const ctx = c.getContext('2d')
    let raf
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight }
    resize()
    window.addEventListener('resize', resize)
    const pts = Array.from({ length: 40 }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
      r: Math.random() * 1.4 + .4, o: Math.random() * .12 + .04,
    }))
    const onScroll = () => { c.style.transform = `translateY(${window.scrollY * .22}px)` }
    window.addEventListener('scroll', onScroll, { passive: true })
    const tick = () => {
      ctx.clearRect(0, 0, c.width, c.height)
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > c.width) p.vx *= -1
        if (p.y < 0 || p.y > c.height) p.vy *= -1
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(45,48,112,${p.o})`; ctx.fill()
      })
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d < 120) {
          ctx.beginPath()
          ctx.strokeStyle = `rgba(45,48,112,${.06 * (1 - d / 120)})`
          ctx.lineWidth = .5; ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke()
        }
      }
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('scroll', onScroll) }
  }, [])
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
}

function useCounter(target, dec = 0, on = false) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!on) return
    let raf
    const t0 = performance.now()
    const step = now => {
      const p = Math.min((now - t0) / 2000, 1)
      setV(parseFloat(((1 - Math.pow(1 - p, 3)) * target).toFixed(dec)))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [on, target, dec])
  return v
}

const STATS = [
  { val: 1250, suffix: '+',    label: 'Verwaltete Einheiten' },
  { val: 18,   suffix: ' J.',  label: 'Jahre Erfahrung'      },
  { val: 340,  suffix: '+',    label: 'Zufriedene Eigentümer'},
  { val: 4.9,  suffix: '/5',   label: 'Kundenbewertung', dec: 1 },
]

export default function Hero() {
  const statsRef = useRef(null)
  const [on, setOn] = useState(false)
  const vals = [
    useCounter(1250, 0, on),
    useCounter(18,   0, on),
    useCounter(340,  0, on),
    useCounter(4.9,  1, on),
  ]

  useEffect(() => {
    if (!statsRef.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOn(true) }, { threshold: .3 })
    io.observe(statsRef.current)
    return () => io.disconnect()
  }, [])

  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" style={{
      position: 'relative',
      minHeight: '100vh',
      overflow: 'hidden',
      background: 'linear-gradient(150deg, #eef2ff 0%, #f8fafc 55%, #fdf4f4 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      paddingTop: '100px',
      paddingBottom: '80px',
    }}>
      <ParticleCanvas />

      {/* Decorative shape */}
      <div className="geo-float" style={{
        position: 'absolute', top: '8%', right: '4%',
        width: 'clamp(200px, 28vw, 360px)', height: 'clamp(200px, 28vw, 360px)',
        pointerEvents: 'none', zIndex: 1, opacity: .1,
      }}>
        <svg viewBox="0 0 360 360" fill="none">
          <rect x="30" y="30" width="300" height="300" stroke="#2D3070" strokeWidth="1"/>
          <rect x="70" y="70" width="220" height="220" stroke="#2D3070" strokeWidth="1" transform="rotate(16 180 180)"/>
          <circle cx="180" cy="180" r="110" stroke="#C0392B" strokeWidth="1"/>
          <circle cx="180" cy="180" r="60" stroke="#2D3070" strokeWidth=".7"/>
          <circle cx="180" cy="180" r="16" fill="#2D3070" opacity=".35"/>
          <line x1="60" y1="180" x2="300" y2="180" stroke="#2D3070" strokeWidth=".5"/>
          <line x1="180" y1="60" x2="180" y2="300" stroke="#2D3070" strokeWidth=".5"/>
        </svg>
      </div>

      <div className="geo-spin" style={{
        position: 'absolute', bottom: '18%', left: '-50px',
        width: '180px', height: '180px',
        border: '1px dashed rgba(45,48,112,.1)',
        borderRadius: '50%', pointerEvents: 'none', zIndex: 1,
      }} />

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto', padding: '0 24px', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>

          {/* Left — editorial copy */}
          <div>
            <div className="hero-badge" style={{ marginBottom: '32px' }}>
              <span className="s-label s-label-light">
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C0392B', display: 'inline-block' }} />
                Hausverwaltung · München · Seit 2006
              </span>
            </div>

            <h1 className="hero-h1" style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.4rem, 5vw, 4.25rem)',
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-.028em',
              color: '#0f172a',
              marginBottom: '28px',
              maxWidth: '540px',
            }}>
              Ihre Immobilie.{' '}
              <em style={{ fontStyle: 'italic', color: '#2D3070' }}>Professionell
              verwaltet.</em>
            </h1>

            <p className="hero-sub" style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '1.05rem',
              color: '#64748b',
              lineHeight: 1.8,
              maxWidth: '420px',
              marginBottom: '16px',
            }}>
              Agera betreut WEG- und Mietimmobilien in München mit einem Team aus erfahrenen
              Verwaltern, transparenten Prozessen und direktem Ansprechpartner.
            </p>

            <p className="hero-sub" style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '.9rem',
              color: '#94a3b8',
              lineHeight: 1.75,
              maxWidth: '400px',
              marginBottom: '44px',
            }}>
              Von der Eigentümerversammlung bis zur Betriebskostenabrechnung —
              wir übernehmen die vollständige Verwaltung Ihres Objekts.
            </p>

            <div className="hero-cta" style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <button onClick={() => go('kontakt')} className="btn-grad"
                      style={{ padding: '.9rem 2rem', fontSize: '.9rem', borderRadius: '8px' }}>
                Beratung anfragen
              </button>
              <button onClick={() => go('leistungen')}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '.875rem', fontWeight: 500,
                        color: '#2D3070',
                        display: 'flex', alignItems: 'center', gap: '6px',
                        transition: 'gap .25s ease',
                      }}
                      onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                      onMouseLeave={e => e.currentTarget.style.gap = '6px'}
              >
                Leistungen ansehen
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Right — stats + quick info */}
          <div className="hero-cta">
            <div ref={statsRef} style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px',
              marginBottom: '24px',
            }}>
              {STATS.map((s, i) => (
                <div key={i} className="stat-card" style={{ padding: '1.5rem', textAlign: 'left' }}>
                  <div className="g-text" style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)',
                    fontWeight: 600,
                    letterSpacing: '-.03em',
                    lineHeight: 1, marginBottom: '6px',
                  }}>
                    {vals[i]}{s.suffix}
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.78rem', color: '#94a3b8', lineHeight: 1.4 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Info strip */}
            <div style={{
              background: '#fff',
              borderRadius: '12px',
              padding: '1.25rem 1.5rem',
              border: '1px solid rgba(45,48,112,.07)',
              boxShadow: '0 2px 8px rgba(0,0,0,.04)',
              display: 'flex', alignItems: 'center', gap: '12px',
            }}>
              <div style={{
                width: '38px', height: '38px', borderRadius: '8px', flexShrink: 0,
                background: 'linear-gradient(135deg, #2D3070, #C0392B)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: '1rem' }}>⭐</span>
              </div>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: '.875rem', color: '#0f172a' }}>
                  4.9 von 5 Sternen
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.78rem', color: '#94a3b8' }}>
                  Aus 340+ verifizierten Kundenbewertungen
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom breadcrumb nav hint */}
        <div style={{
          marginTop: '64px',
          paddingTop: '32px',
          borderTop: '1px solid rgba(15,23,42,.07)',
          display: 'flex', gap: '32px', flexWrap: 'wrap',
        }}>
          {['WEG-Verwaltung', 'Mietverwaltung', 'Technisches Management', 'Portfolio-Beratung'].map((item, i) => (
            <button key={i} onClick={() => go('leistungen')}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '.8rem', fontWeight: 500,
                      color: '#94a3b8',
                      display: 'flex', alignItems: 'center', gap: '5px',
                      transition: 'color .2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#2D3070'}
                    onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
            >
              <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#C0392B', flexShrink: 0 }} />
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-ind">
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '.6rem', letterSpacing: '.18em', color: 'rgba(15,23,42,.3)', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{ width: '1px', height: '36px', background: 'linear-gradient(to bottom, rgba(15,23,42,.25), transparent)' }} />
      </div>
    </section>
  )
}
