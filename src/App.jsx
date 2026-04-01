import { useState, useEffect, useRef, useCallback } from 'react'

/* ══════════════════════════════════════════════
   HERO CANVAS — particle network + grid
══════════════════════════════════════════════ */
function HeroCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - .5) * .28,
      vy: (Math.random() - .5) * .28,
      r: Math.random() * 1.4 + .4,
      o: Math.random() * .35 + .1,
    }))

    const drawGrid = () => {
      ctx.strokeStyle = 'rgba(45,48,112,0.08)'
      ctx.lineWidth = 1
      const sp = 64
      for (let x = 0; x < canvas.width;  x += sp) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += sp) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke()
      }
    }

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      drawGrid()

      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(80,85,160,${p.o})`
        ctx.fill()
      })

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d  = Math.sqrt(dx * dx + dy * dy)
          if (d < 110) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(192,57,43,${.11 * (1 - d / 110)})`
            ctx.lineWidth = .6
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(tick)
    }
    tick()

    /* translateZ parallax — canvas scrolls at 35% speed, creating depth */
    const onParallax = () => {
      canvas.style.transform = `translateY(${window.scrollY * 0.35}px) translateZ(-1px)`
      canvas.style.willChange = 'transform'
    }
    window.addEventListener('scroll', onParallax, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onParallax)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-70" />
}

/* ══════════════════════════════════════════════
   DATA
══════════════════════════════════════════════ */
const SERVICES = [
  {
    icon: '🏗️',
    title: 'Technisches Management',
    desc: 'Vollständige technische Betreuung Ihrer Immobilien — von laufender Instandhaltung bis zur wertsteigernden Modernisierung.',
    tag: 'Instandhaltung & Sanierung',
  },
  {
    icon: '💼',
    title: 'Kaufmännische Verwaltung',
    desc: 'Transparente Buchhaltung, rechtssichere Nebenkostenabrechnungen und professionelles Mieterinkasso aus einer Hand.',
    tag: 'Buchhaltung & Abrechnung',
  },
  {
    icon: '⚖️',
    title: 'WEG-Verwaltung',
    desc: 'Kompetente Verwaltung von Wohnungseigentümergemeinschaften — von der Eigentümerversammlung bis zur Beschlusssammlung.',
    tag: 'Wohnungseigentum',
  },
  {
    icon: '📊',
    title: 'Portfolio-Optimierung',
    desc: 'Strategische Beratung zur nachhaltigen Wertsteigerung und Renditeoptimierung Ihres Immobilienbestandes.',
    tag: 'Strategie & Rendite',
  },
]

const TESTIMONIALS = [
  {
    name: 'Maria Schneider',
    role: 'Eigentümerin, München',
    text: 'Agera hat unsere Immobilienverwaltung vollständig transformiert. Professionell, zuverlässig und immer erreichbar — ein Team, dem man blind vertrauen kann.',
    stars: 5,
  },
  {
    name: 'Thomas Bauer',
    role: 'Investor, Frankfurt',
    text: 'Seit fünf Jahren vertrauen wir Agera unser Portfolio an. Die Transparenz der Abrechnungen und die Qualität der Arbeit sind schlicht beeindruckend.',
    stars: 5,
  },
  {
    name: 'Sarah Koch',
    role: 'WEG-Beirätin, Hamburg',
    text: 'Die digitalen Tools und der persönliche Service machen Agera zu unserem absoluten Wunschpartner für alle Verwaltungsaufgaben rund um unsere Anlage.',
    stars: 5,
  },
]

const CHECKPOINTS = [
  { year: '2006', text: 'Gründung von Agera Hausverwaltung in München' },
  { year: '2010', text: 'Expansion auf über 500 verwaltete Einheiten' },
  { year: '2015', text: 'Launch der eigenen digitalen Verwaltungsplattform' },
  { year: '2020', text: 'Auszeichnung als Top-Hausverwaltung Bayern' },
  { year: '2024', text: 'Über 1.250 Einheiten unter professioneller Betreuung' },
]

const CONTACT_INFO = [
  { icon: '📍', label: 'Adresse',    value: 'Maximilianstraße 12, 80539 München' },
  { icon: '📞', label: 'Telefon',    value: '+49 89 1234 5678' },
  { icon: '✉️', label: 'E-Mail',     value: 'info@agera-hausverwaltung.de' },
  { icon: '🕐', label: 'Bürozeiten', value: 'Mo – Fr: 8:00 – 17:00 Uhr' },
]

const FOOTER_COLS = [
  {
    title: 'Leistungen',
    links: ['WEG-Verwaltung', 'Mietverwaltung', 'Technisches Management', 'Portfolio-Beratung'],
  },
  {
    title: 'Unternehmen',
    links: ['Über uns', 'Team', 'Karriere', 'Presse'],
  },
  {
    title: 'Rechtliches',
    links: ['Datenschutz', 'Impressum', 'AGB', 'Cookie-Einstellungen'],
  },
]

/* ══════════════════════════════════════════════
   COUNTER HOOK
══════════════════════════════════════════════ */
function useCounter(target, duration = 2000, decimals = 0, started = false) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!started) return
    let raf
    const t0 = performance.now()
    const step = (now) => {
      const p = Math.min((now - t0) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(parseFloat((eased * target).toFixed(decimals)))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [started, target, duration, decimals])
  return value
}

/* ══════════════════════════════════════════════
   APP
══════════════════════════════════════════════ */
export default function App() {
  const [scrolled,         setScrolled]         = useState(false)
  const [mobileOpen,       setMobileOpen]        = useState(false)
  const [activeSlide,      setActiveSlide]       = useState(0)
  const [countersStarted,  setCountersStarted]   = useState(false)
  const [formData,         setFormData]          = useState({ name: '', email: '', phone: '', message: '' })
  const [formSent,         setFormSent]          = useState(false)

  const statsRef = useRef(null)

  const units  = useCounter(1250, 2000, 0, countersStarted)
  const years  = useCounter(18,   1600, 0, countersStarted)
  const clients = useCounter(340, 1800, 0, countersStarted)
  const rating  = useCounter(4.9, 1500, 1, countersStarted)

  /* scroll handler */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* scroll-reveal observer */
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: .12, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  /* stats counter observer */
  useEffect(() => {
    if (!statsRef.current) return
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCountersStarted(true) },
      { threshold: .25 }
    )
    io.observe(statsRef.current)
    return () => io.disconnect()
  }, [])

  /* testimonials auto-play */
  useEffect(() => {
    const t = setInterval(() => setActiveSlide(p => (p + 1) % TESTIMONIALS.length), 5500)
    return () => clearInterval(t)
  }, [])

  /* smooth anchor scroll helper */
  const handleNav = useCallback((e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormSent(true)
    setFormData({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setFormSent(false), 6000)
  }

  const STATS = [
    { value: units,  suffix: '+',   label: 'Verwaltete Einheiten', icon: '🏢' },
    { value: years,  suffix: ' J.', label: 'Jahre Erfahrung',      icon: '⭐' },
    { value: clients,suffix: '+',   label: 'Zufriedene Kunden',    icon: '👥' },
    { value: rating, suffix: ' / 5',label: 'Kundenbewertung',      icon: '🏆' },
  ]

  /* ─── render ──────────────────────────────── */
  return (
    <div className="min-h-screen" style={{ fontFamily: 'var(--font-body)' }}>

      {/* ════════════════════ HEADER ════════════════════ */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 glass-nav py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-6">

          {/* Logo */}
          <a href="#" onClick={e => handleNav(e, 'hero')} className="flex items-center gap-3 group shrink-0">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center text-white text-base font-bold transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                scrolled
                  ? 'shadow-[0_4px_12px_rgba(45,48,112,0.35)]'
                  : 'shadow-[0_4px_12px_rgba(0,0,0,0.3)]'
              }`}
              style={{
                background: 'linear-gradient(135deg,#2D3070,#C0392B)',
                fontFamily: 'var(--font-syne)',
              }}
            >
              A
            </div>
            <span
              className={`font-bold text-base tracking-widest transition-colors duration-300 ${scrolled ? 'text-[#0f1135]' : 'text-white'}`}
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              AGERA
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {[
              { label: 'Leistungen', id: 'leistungen' },
              { label: 'Über uns',   id: 'ueber-uns'  },
              { label: 'Referenzen', id: 'referenzen' },
              { label: 'Kontakt',    id: 'kontakt'    },
            ].map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={e => handleNav(e, id)}
                className={`nav-link ${scrolled ? 'scrolled' : ''}`}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="#kontakt"
            onClick={e => handleNav(e, 'kontakt')}
            className="btn-primary hidden md:inline-block"
            style={{ padding: '.625rem 1.375rem', fontSize: '.75rem' }}
          >
            Beratung anfragen
          </a>

          {/* Mobile burger */}
          <button
            className={`md:hidden flex flex-col gap-1.5 p-1 ${scrolled ? 'text-[#0f1135]' : 'text-white'}`}
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Menü"
          >
            {[0, 1, 2].map(i => (
              <span key={i} className="block w-5 h-0.5 bg-current rounded-full" />
            ))}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden bg-white/97 backdrop-blur-xl border-t border-slate-100 px-6 py-4 shadow-xl">
            {[
              { label: 'Leistungen', id: 'leistungen' },
              { label: 'Über uns',   id: 'ueber-uns'  },
              { label: 'Referenzen', id: 'referenzen' },
              { label: 'Kontakt',    id: 'kontakt'    },
            ].map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={e => handleNav(e, id)}
                className="block py-3 text-[#0f1135] font-medium border-b border-slate-100 last:border-0 text-sm"
                style={{ fontFamily: 'var(--font-syne)', letterSpacing: '.05em' }}
              >
                {label}
              </a>
            ))}
            <a
              href="#kontakt"
              onClick={e => handleNav(e, 'kontakt')}
              className="btn-primary block text-center mt-4"
              style={{ padding: '.75rem' }}
            >
              Beratung anfragen
            </a>
          </div>
        )}
      </header>

      {/* ════════════════════ HERO ════════════════════ */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(145deg,#080920 0%,#0f1135 45%,#130920 100%)' }}
      >
        <HeroCanvas />

        {/* layered overlays */}
        <div className="absolute inset-0 z-10"
             style={{ background: 'radial-gradient(ellipse 80% 60% at 60% 40%,rgba(45,48,112,0.08) 0%,transparent 70%)' }} />
        <div className="absolute inset-0 z-10"
             style={{ background: 'linear-gradient(to bottom,transparent 60%,#0f1135 100%)' }} />

        {/* content */}
        <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">

          {/* badge */}
          <div
            className="hero-badge section-label section-label-dark mb-8 mx-auto"
            style={{ width: 'fit-content' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0392B] animate-pulse" />
            München &amp; Umgebung · Gegründet 2006
          </div>

          {/* headline */}
          <h1
            className="hero-headline text-white mb-6"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem,5.5vw,5rem)',
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-.025em',
            }}
          >
            Ihr Immobilien&shy;vermögen<br />
            in <em className="gradient-text-shimmer not-italic">professionellen</em> Händen
          </h1>

          {/* sub */}
          <p
            className="hero-sub text-slate-400 max-w-2xl mx-auto mb-10 text-lg"
            style={{ lineHeight: 1.75 }}
          >
            Agera Hausverwaltung steht für transparente Prozesse, persönlichen Service und
            über 18 Jahre Expertise im bayerischen Immobilienmarkt — alles aus einer Hand.
          </p>

          {/* CTAs */}
          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="#kontakt" onClick={e => handleNav(e, 'kontakt')} className="btn-primary">
              Kostenlose Beratung anfragen →
            </a>
            <a href="#leistungen" onClick={e => handleNav(e, 'leistungen')} className="btn-outline">
              Unsere Leistungen
            </a>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="scroll-indicator text-white/40">
          <span style={{ fontFamily: 'var(--font-syne)', fontSize: '.65rem', letterSpacing: '.18em' }}>SCROLL</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* ════════════════════ STATS ════════════════════ */}
      <section
        id="stats"
        ref={statsRef}
        className="relative z-30 px-6"
        style={{ marginTop: '-4.5rem' }}
      >
        <div className="scene-3d max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s, i) => (
            <div
              key={i}
              className="stat-card card-3d reveal text-center"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="text-2xl mb-2">{s.icon}</div>
              <div
                className="gradient-text font-bold mb-1"
                style={{ fontFamily: 'var(--font-syne)', fontSize: 'clamp(1.6rem,3vw,2.25rem)' }}
              >
                {s.value}{s.suffix}
              </div>
              <div className="text-slate-500 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════ SERVICES ════════════════════ */}
      <section id="leistungen" className="py-32 px-6" style={{ background: 'linear-gradient(180deg,#f8fafc 0%,#fff 100%)' }}>
        <div className="max-w-7xl mx-auto">

          {/* heading */}
          <div className="text-center mb-16">
            <div className="section-label section-label-light mb-5 mx-auto reveal" style={{ width: 'fit-content' }}>
              Unsere Leistungen
            </div>
            <h2
              className="reveal delay-100 text-[#0f1135] mb-5"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem,4vw,3.5rem)',
                fontWeight: 600,
                letterSpacing: '-.025em',
                lineHeight: 1.12,
              }}
            >
              Vollumfängliche{' '}
              <em className="gradient-text not-italic">Immobilien&shy;verwaltung</em>
            </h2>
            <p className="reveal delay-200 text-slate-500 max-w-xl mx-auto text-lg" style={{ lineHeight: 1.75 }}>
              Wir übernehmen die komplette Verantwortung — damit Sie sich auf das Wesentliche konzentrieren können.
            </p>
          </div>

          {/* grid — asymmetric via alternating mt offset */}
          <div className="scene-3d grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((svc, i) => (
              <div
                key={i}
                className={`service-card card-3d p-7 reveal ${i % 2 === 1 ? 'lg:mt-10' : ''}`}
                style={{ transitionDelay: `${i * .12}s` }}
              >
                <div className="service-icon">{svc.icon}</div>

                <span
                  className="inline-block text-xs font-semibold text-[#C0392B] mb-3 tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-syne)' }}
                >
                  {svc.tag}
                </span>

                <h3
                  className="text-[#0f1135] text-xl font-semibold mb-3"
                  style={{ fontFamily: 'var(--font-display)', lineHeight: 1.25 }}
                >
                  {svc.title}
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed mb-5">{svc.desc}</p>

                <span
                  className="inline-flex items-center gap-1.5 text-sm text-[#2D3070] font-semibold cursor-pointer"
                  style={{ fontFamily: 'var(--font-syne)' }}
                >
                  Mehr erfahren
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ ABOUT ════════════════════ */}
      <section id="ueber-uns" className="py-32 px-6 relative overflow-hidden" style={{ background: '#0f1135' }}>

        {/* decorative blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
             style={{ background: 'radial-gradient(circle,rgba(45,48,112,0.12) 0%,transparent 65%)' }} />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] pointer-events-none"
             style={{ background: 'radial-gradient(circle,rgba(192,57,43,0.08) 0%,transparent 65%)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none geo-ring opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none geo-ring-2 opacity-20" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">

          {/* Left visual */}
          <div className="reveal-left">
            <div className="relative max-w-sm mx-auto">
              {/* main square */}
              <div
                className="aspect-square rounded-2xl relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg,rgba(45,48,112,0.15),rgba(192,57,43,0.08))',
                  border: '1px solid rgba(45,48,112,0.2)',
                }}
              >
                {/* SVG blueprint art */}
                <svg className="absolute inset-0 w-full h-full opacity-25" viewBox="0 0 400 400" fill="none">
                  {/* grid of squares */}
                  {Array.from({ length: 5 }, (_, r) =>
                    Array.from({ length: 5 }, (_, c) => (
                      <rect
                        key={`${r}-${c}`}
                        x={25 + c * 70} y={25 + r * 70}
                        width={50} height={50}
                        stroke="#2D3070" strokeWidth=".8" rx="3"
                      />
                    ))
                  )}
                  <circle cx="200" cy="200" r="90"  stroke="#C0392B" strokeWidth=".8" />
                  <circle cx="200" cy="200" r="50"  stroke="#2D3070" strokeWidth=".8" />
                  <line x1="110" y1="200" x2="290" y2="200" stroke="#2D3070" strokeWidth=".6" />
                  <line x1="200" y1="110" x2="200" y2="290" stroke="#2D3070" strokeWidth=".6" />
                </svg>

                {/* center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    className="gradient-text font-bold leading-none"
                    style={{ fontFamily: 'var(--font-syne)', fontSize: '5rem' }}
                  >
                    18
                  </span>
                  <span
                    className="text-white/50 text-xs tracking-widest mt-2"
                    style={{ fontFamily: 'var(--font-syne)' }}
                  >
                    JAHRE ERFAHRUNG
                  </span>
                </div>
              </div>

              {/* floating badge */}
              <div className="glass-card depth-float rounded-xl px-5 py-4 absolute -bottom-5 -right-5">
                <div
                  className="gradient-text-neon font-bold text-2xl leading-none"
                  style={{ fontFamily: 'var(--font-syne)' }}
                >
                  4.9 ★
                </div>
                <div className="text-white/50 text-xs mt-1">340+ Bewertungen</div>
              </div>

              {/* floating badge 2 */}
              <div className="glass-card depth-float-alt rounded-xl px-5 py-4 absolute -top-5 -left-5">
                <div
                  className="gradient-text font-bold text-xl leading-none"
                  style={{ fontFamily: 'var(--font-syne)' }}
                >
                  1.250+
                </div>
                <div className="text-white/50 text-xs mt-1">Einheiten verwaltet</div>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="reveal-right">
            <div className="section-label section-label-dark mb-6" style={{ width: 'fit-content' }}>
              Über Agera
            </div>

            <h2
              className="text-white mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem,4vw,3.25rem)',
                fontWeight: 600,
                letterSpacing: '-.025em',
                lineHeight: 1.12,
              }}
            >
              Vertrauen durch{' '}
              <em className="gradient-text not-italic">Kompetenz</em>
            </h2>

            <p className="text-slate-400 text-lg mb-10" style={{ lineHeight: 1.75 }}>
              Seit 2006 verwalten wir Wohn- und Gewerbeimmobilien mit einem klaren Versprechen:
              Transparenz, Verlässlichkeit und persönliche Betreuung. Unser Team verbindet
              fundiertes Immobilienwissen mit modernsten digitalen Prozessen.
            </p>

            {/* timeline */}
            <div className="relative pl-6">
              <div className="timeline-line" />
              <div className="space-y-6">
                {CHECKPOINTS.map((cp, i) => (
                  <div
                    key={i}
                    className={`flex gap-4 items-start reveal delay-${Math.min((i+1)*100, 500)}`}
                  >
                    <div className="timeline-dot -ml-[1.375rem]" />
                    <div>
                      <span
                        className="text-xs text-[#C0392B] font-semibold tracking-wider"
                        style={{ fontFamily: 'var(--font-syne)' }}
                      >
                        {cp.year}
                      </span>
                      <p className="text-slate-300 text-sm mt-0.5" style={{ lineHeight: 1.6 }}>
                        {cp.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ TESTIMONIALS ════════════════════ */}
      <section id="referenzen" className="py-32 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(180deg,#f8fafc 0%,#fff 100%)' }}>

        {/* watermark quote */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="text-[#0f1135] opacity-[0.025] font-bold leading-none"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(16rem,30vw,24rem)' }}
          >
            „
          </span>
        </div>

        <div className="max-w-3xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="section-label section-label-light mb-5 mx-auto reveal" style={{ width: 'fit-content' }}>
              Kundenstimmen
            </div>
            <h2
              className="text-[#0f1135] reveal delay-100"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem,4vw,3.25rem)',
                fontWeight: 600,
                letterSpacing: '-.025em',
                lineHeight: 1.12,
              }}
            >
              Was unsere Kunden{' '}
              <em className="gradient-text not-italic">sagen</em>
            </h2>
          </div>

          {/* carousel wrapper */}
          <div className="overflow-hidden rounded-2xl reveal delay-200">
            <div
              className="testimonial-track"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={i}
                  className="w-full flex-shrink-0 bg-white rounded-2xl p-10"
                  style={{ boxShadow: '0 25px 60px -15px rgba(0,0,0,0.1)' }}
                >
                  {/* stars */}
                  <div className="flex gap-0.5 mb-6">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <span key={j} className="text-amber-400 text-lg">★</span>
                    ))}
                  </div>

                  <blockquote
                    className="text-[#0f1135] mb-8"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.1rem,2.5vw,1.4rem)',
                      fontStyle: 'italic',
                      lineHeight: 1.55,
                    }}
                  >
                    „{t.text}"
                  </blockquote>

                  <div className="flex items-center gap-4">
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg,#2D3070,#C0392B)', fontFamily: 'var(--font-syne)' }}
                    >
                      {t.name[0]}
                    </div>
                    <div>
                      <div
                        className="font-semibold text-[#0f1135] text-sm"
                        style={{ fontFamily: 'var(--font-syne)' }}
                      >
                        {t.name}
                      </div>
                      <div className="text-slate-400 text-xs mt-0.5">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* dots */}
          <div className="flex justify-center gap-2.5 mt-7">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === activeSlide
                    ? 'w-8 h-2.5'
                    : 'w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
                style={i === activeSlide
                  ? { background: 'linear-gradient(90deg,#2D3070,#C0392B)' }
                  : {}
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ CTA BAND ════════════════════ */}
      <section
        className="py-28 px-6 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg,#090a2e 0%,#1a1e55 40%,#090a2e 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradientShift 10s ease infinite',
        }}
      >
        {/* glow spots */}
        <div className="absolute inset-0 pointer-events-none"
             style={{ background: 'radial-gradient(ellipse 60% 80% at 20% 50%,rgba(45,48,112,0.15),transparent 60%), radial-gradient(ellipse 60% 80% at 80% 50%,rgba(192,57,43,0.1),transparent 60%)' }} />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2
            className="text-white mb-5 reveal"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem,5vw,4rem)',
              fontWeight: 600,
              letterSpacing: '-.03em',
              lineHeight: 1.1,
            }}
          >
            Bereit für eine bessere{' '}
            <em className="gradient-text-shimmer not-italic">Hausverwaltung?</em>
          </h2>

          <p className="text-slate-400 text-xl mb-10 reveal delay-100" style={{ lineHeight: 1.7 }}>
            Kontaktieren Sie uns für eine kostenlose und unverbindliche Erstberatung.
          </p>

          <div className="reveal delay-200 inline-block">
            <a
              href="#kontakt"
              onClick={e => handleNav(e, 'kontakt')}
              className="btn-primary btn-pulse"
              style={{ fontSize: '1rem', padding: '1.125rem 2.5rem' }}
            >
              Jetzt Beratungsgespräch vereinbaren →
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════ CONTACT ════════════════════ */}
      <section id="kontakt" className="py-32 px-6" style={{ background: 'linear-gradient(180deg,#f8fafc 0%,#fff 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-14 lg:gap-20">

            {/* Left — info */}
            <div className="reveal-left">
              <div className="section-label section-label-light mb-6" style={{ width: 'fit-content' }}>
                Kontakt
              </div>
              <h2
                className="text-[#0f1135] mb-5"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem,4vw,3.25rem)',
                  fontWeight: 600,
                  letterSpacing: '-.025em',
                  lineHeight: 1.12,
                }}
              >
                Sprechen wir über{' '}
                <em className="gradient-text not-italic">Ihre Immobilie</em>
              </h2>

              <p className="text-slate-500 mb-10 text-lg" style={{ lineHeight: 1.75 }}>
                Unser Team steht Ihnen persönlich zur Seite. Vereinbaren Sie ein kostenfreies
                Erstgespräch und erfahren Sie, wie wir Ihre Verwaltung auf das nächste Level bringen.
              </p>

              {/* info cards */}
              <div className="space-y-5">
                {CONTACT_INFO.map((info, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-4 reveal delay-${(i+1)*100}`}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{
                        background: 'linear-gradient(135deg,rgba(45,48,112,0.08),rgba(192,57,43,0.08))',
                        border: '1px solid rgba(45,48,112,0.14)',
                      }}
                    >
                      {info.icon}
                    </div>
                    <div className="pt-0.5">
                      <div
                        className="text-xs text-slate-400 font-semibold tracking-wider uppercase mb-0.5"
                        style={{ fontFamily: 'var(--font-syne)' }}
                      >
                        {info.label}
                      </div>
                      <div className="text-[#0f1135] font-medium text-sm">{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — form */}
            <div className="reveal-right">
              {formSent ? (
                <div
                  className="h-full min-h-[400px] flex flex-col items-center justify-center text-center rounded-2xl p-12"
                  style={{
                    background: 'linear-gradient(135deg,rgba(45,48,112,0.04),rgba(192,57,43,0.04))',
                    border: '2px solid rgba(45,48,112,0.18)',
                  }}
                >
                  <div className="text-5xl mb-5">✅</div>
                  <h3
                    className="text-[#0f1135] text-2xl font-semibold mb-3"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Nachricht gesendet!
                  </h3>
                  <p className="text-slate-500 max-w-xs" style={{ lineHeight: 1.7 }}>
                    Vielen Dank für Ihre Anfrage. Wir melden uns innerhalb von 24 Stunden bei Ihnen.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl p-8 shadow-depth-lg"
                >
                  {/* Name */}
                  <div className="form-group">
                    <input
                      type="text"
                      id="f-name"
                      placeholder=" "
                      required
                      className="form-input"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                    <label htmlFor="f-name" className="form-label">Ihr Name *</label>
                  </div>

                  {/* Email */}
                  <div className="form-group">
                    <input
                      type="email"
                      id="f-email"
                      placeholder=" "
                      required
                      className="form-input"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                    <label htmlFor="f-email" className="form-label">E-Mail-Adresse *</label>
                  </div>

                  {/* Phone */}
                  <div className="form-group">
                    <input
                      type="tel"
                      id="f-phone"
                      placeholder=" "
                      className="form-input"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    />
                    <label htmlFor="f-phone" className="form-label">Telefon (optional)</label>
                  </div>

                  {/* Message */}
                  <div className="form-group">
                    <textarea
                      id="f-msg"
                      rows={5}
                      placeholder=" "
                      required
                      className="form-input"
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                    />
                    <label htmlFor="f-msg" className="form-label textarea-label">Ihre Nachricht *</label>
                  </div>

                  <button type="submit" className="btn-primary w-full text-base" style={{ padding: '1rem' }}>
                    Anfrage absenden →
                  </button>

                  <p className="text-xs text-slate-400 text-center mt-4">
                    Ihre Daten werden vertraulich behandelt und nicht an Dritte weitergegeben.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ FOOTER ════════════════════ */}
      <footer style={{ background: '#07081f' }}>
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-8">

          {/* top grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">

            {/* brand col */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold"
                  style={{ background: 'linear-gradient(135deg,#2D3070,#C0392B)', fontFamily: 'var(--font-syne)' }}
                >
                  A
                </div>
                <span
                  className="text-white font-bold text-base tracking-widest"
                  style={{ fontFamily: 'var(--font-syne)' }}
                >
                  AGERA
                </span>
              </div>

              <p className="text-slate-600 text-sm mb-6" style={{ lineHeight: 1.75 }}>
                Professionelle Hausverwaltung für München und Umgebung — Ihr Partner für nachhaltige
                Immobilienbewirtschaftung seit 2006.
              </p>

              <div className="flex gap-2.5">
                {[
                  { label: 'LinkedIn', glyph: '🔗' },
                  { label: 'Facebook', glyph: '📘' },
                  { label: 'X',        glyph: '✕'  },
                  { label: 'Instagram',glyph: '◈'  },
                ].map(({ label, glyph }) => (
                  <a key={label} href="#" aria-label={label} className="social-icon">
                    <span className="text-xs font-bold" style={{ fontFamily: 'var(--font-syne)' }}>{glyph}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* link cols */}
            {FOOTER_COLS.map(col => (
              <div key={col.title}>
                <h4
                  className="text-white text-xs font-semibold tracking-widest uppercase mb-5"
                  style={{ fontFamily: 'var(--font-syne)' }}
                >
                  {col.title}
                </h4>
                <ul className="space-y-3">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="footer-link">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* divider */}
          <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-700 text-sm">
              © 2024 Agera Hausverwaltung GmbH · Alle Rechte vorbehalten.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
              <span
                className="text-slate-700 text-xs tracking-widest"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                ALLE SYSTEME AKTIV
              </span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  )
}
