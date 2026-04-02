import { useState, useEffect } from 'react'

const LINKS = [
  { label: 'Leistungen', id: 'leistungen' },
  { label: 'Über uns',   id: 'ueber-uns'  },
  { label: 'Referenzen', id: 'referenzen' },
  { label: 'Kontakt',    id: 'kontakt'    },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [open,      setOpen]      = useState(false)
  const [active,    setActive]    = useState('')
  const [progress,  setProgress]  = useState(0)

  /* Scroll state + progress bar */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56)
      const max = document.body.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Scroll-spy — track active section */
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    )
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  const go = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  const scrolledStyle = {
    background: 'rgba(255,255,255,.96)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    borderBottom: '1px solid rgba(0,0,0,.06)',
    boxShadow: '0 1px 30px rgba(0,0,0,.06)',
  }

  return (
    <>
      {/* Scroll progress bar — sits above everything */}
      <div className="scroll-progress" style={{ width: `${progress}%` }} />

      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'background .4s var(--ease-out-quart), box-shadow .4s var(--ease-out-quart), border-color .4s',
        ...(scrolled ? scrolledStyle : { background: 'transparent' }),
      }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto', padding: '0 24px',
          height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>

          {/* Logo */}
          <a href="#" onClick={e => go(e, 'hero')}
             style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 700, fontSize: '1.5rem',
              color: '#0f172a', letterSpacing: '-0.02em',
            }}>
              Agera
            </span>
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%',
              background: '#C0392B', marginBottom: '6px', flexShrink: 0,
              transition: 'transform .3s var(--ease-out-expo)',
            }} />
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center" style={{ gap: '32px' }}>
            {LINKS.map(({ label, id }) => (
              <a key={id} href={`#${id}`} onClick={e => go(e, id)}
                 className={`nav-link${active === id ? ' active' : ''}`}
                 style={{
                   fontFamily: "'DM Sans', sans-serif",
                   fontSize: '.875rem', fontWeight: 500,
                   color: active === id ? '#2D3070' : (scrolled ? '#334155' : '#1e293b'),
                   transition: 'color .25s ease',
                 }}>
                {label}
              </a>
            ))}

            <a href="#kontakt" onClick={e => go(e, 'kontakt')}
               className="btn-grad"
               style={{
                 padding: '.625rem 1.5rem', fontSize: '.8125rem', borderRadius: '6px',
                 position: 'relative', overflow: 'hidden',
               }}
               onClick={e => { go(e, 'kontakt'); addRipple(e) }}>
              Anfragen
            </a>
          </div>

          {/* Burger */}
          <button
            className="md:hidden"
            onClick={() => setOpen(o => !o)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
            aria-label="Menü"
          >
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                width: '22px', height: '2px', background: '#0f172a',
                marginBottom: i < 2 ? '5px' : 0,
                borderRadius: '1px',
                transition: 'all .3s var(--ease-out-quart)',
                transform: open
                  ? i === 0 ? 'rotate(45deg) translateY(7px)'
                  : i === 2 ? 'rotate(-45deg) translateY(-7px)' : 'none'
                  : 'none',
                opacity: open && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>

        {/* Mobile dropdown */}
        <div style={{
          background: 'rgba(255,255,255,.98)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(0,0,0,.06)',
          overflow: 'hidden',
          maxHeight: open ? '400px' : '0',
          transition: 'max-height .4s var(--ease-out-quart)',
        }}>
          <div style={{ padding: open ? '20px 24px 28px' : '0 24px' }}>
            {LINKS.map(({ label, id }, i) => (
              <a key={id} href={`#${id}`} onClick={e => go(e, id)}
                 style={{
                   display: 'block', padding: '13px 0',
                   fontFamily: "'DM Sans', sans-serif",
                   fontSize: '.9375rem',
                   color: active === id ? '#2D3070' : '#0f172a',
                   textDecoration: 'none',
                   borderBottom: '1px solid rgba(0,0,0,.05)',
                   fontWeight: active === id ? 600 : 400,
                   transition: 'color .2s ease',
                   transitionDelay: open ? `${i * 0.05}s` : '0s',
                   opacity: open ? 1 : 0,
                   transform: open ? 'none' : 'translateY(-8px)',
                 }}>
                {label}
              </a>
            ))}
            <a href="#kontakt" onClick={e => go(e, 'kontakt')}
               className="btn-grad"
               style={{
                 display: 'block', textAlign: 'center', marginTop: '18px',
                 padding: '13px', borderRadius: '8px',
                 opacity: open ? 1 : 0,
                 transform: open ? 'none' : 'translateY(-8px)',
                 transition: 'opacity .3s ease, transform .3s ease',
                 transitionDelay: open ? `${LINKS.length * 0.05}s` : '0s',
               }}>
              Beratung anfragen
            </a>
          </div>
        </div>
      </nav>
    </>
  )
}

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
