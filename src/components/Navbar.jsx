import { useState, useEffect } from 'react'

const LINKS = [
  { label: 'Leistungen', id: 'leistungen' },
  { label: 'Über uns',   id: 'ueber-uns'  },
  { label: 'Referenzen', id: 'referenzen' },
  { label: 'Kontakt',    id: 'kontakt'    },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 56)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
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
    padding: '0',
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      transition: 'all .45s ease',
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
          }} />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center" style={{ gap: '32px' }}>
          {LINKS.map(({ label, id }) => (
            <a key={id} href={`#${id}`} onClick={e => go(e, id)}
               className="nav-link"
               style={{
                 fontFamily: "'DM Sans', sans-serif",
                 fontSize: '.875rem', fontWeight: 500,
                 color: scrolled ? '#334155' : '#1e293b',
               }}>
              {label}
            </a>
          ))}

          <a href="#kontakt" onClick={e => go(e, 'kontakt')}
             className="btn-grad"
             style={{ padding: '.625rem 1.5rem', fontSize: '.8125rem', borderRadius: '6px' }}>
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
              transition: 'all .3s ease',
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
      {open && (
        <div style={{
          background: 'rgba(255,255,255,.98)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(0,0,0,.06)',
          padding: '20px 24px 28px',
        }}>
          {LINKS.map(({ label, id }) => (
            <a key={id} href={`#${id}`} onClick={e => go(e, id)}
               style={{
                 display: 'block', padding: '13px 0',
                 fontFamily: "'DM Sans', sans-serif",
                 fontSize: '.9375rem', color: '#0f172a',
                 textDecoration: 'none',
                 borderBottom: '1px solid rgba(0,0,0,.05)',
               }}>
              {label}
            </a>
          ))}
          <a href="#kontakt" onClick={e => go(e, 'kontakt')}
             className="btn-grad"
             style={{ display: 'block', textAlign: 'center', marginTop: '18px', padding: '13px', borderRadius: '8px' }}>
            Beratung anfragen
          </a>
        </div>
      )}
    </nav>
  )
}
