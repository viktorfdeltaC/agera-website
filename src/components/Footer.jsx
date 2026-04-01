const COLS = [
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
    links: ['Datenschutz', 'Impressum', 'AGB'],
  },
]

const SOCIALS = [
  { label: 'in', title: 'LinkedIn' },
  { label: 'f',  title: 'Facebook' },
  { label: 'ig', title: 'Instagram' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#0f172a', padding: '80px 24px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Top row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr repeat(3, 1fr)',
          gap: '48px',
          paddingBottom: '64px',
          borderBottom: '1px solid rgba(255,255,255,.07)',
        }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>
              <span style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 700, fontSize: '1.375rem',
                color: '#fff', letterSpacing: '-0.02em',
              }}>
                Agera
              </span>
              <span style={{
                width: '7px', height: '7px', borderRadius: '50%',
                background: '#C0392B', marginBottom: '5px', flexShrink: 0,
              }} />
            </div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '.85rem',
              color: 'rgba(255,255,255,.35)',
              lineHeight: 1.7,
              marginBottom: '28px',
              maxWidth: '220px',
            }}>
              Professionelle Immobilienverwaltung für München und Umgebung — seit 2006.
            </p>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {SOCIALS.map(s => (
                <a key={s.label} href="#" title={s.title}
                   className="s-icon"
                   style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLS.map(col => (
            <div key={col.title}>
              <h4 style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '.7rem', fontWeight: 600,
                letterSpacing: '.1em', textTransform: 'uppercase',
                color: 'rgba(255,255,255,.25)',
                marginBottom: '20px',
              }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '.875rem',
                      color: 'rgba(255,255,255,.4)',
                      textDecoration: 'none',
                      transition: 'color .25s ease',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,.8)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,.4)'}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '24px 0 28px',
          flexWrap: 'wrap', gap: '12px',
        }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '.78rem',
            color: 'rgba(255,255,255,.2)',
          }}>
            © 2025 Agera Hausverwaltung GmbH · Alle Rechte vorbehalten.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%',
              background: '#4ade80',
              boxShadow: '0 0 8px rgba(74,222,128,.6)',
              flexShrink: 0,
            }} />
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '.78rem',
              color: 'rgba(255,255,255,.2)',
            }}>
              Alle Systeme aktiv
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
