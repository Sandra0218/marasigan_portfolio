import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function HomePage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ minHeight: '80vh', maxWidth: '900px', margin: '0 auto', padding: '100px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '60px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '180px', height: '180px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #c9a96e, #8b6914)',
              padding: '3px', flexShrink: 0,
            }}>
              <img
                src="/profile.jpg"
                alt="Cassandra C. Marasigan"
                style={{
                  width: '100%', height: '100%',
                  borderRadius: '50%', objectFit: 'cover',
                  border: '3px solid #0a0a0a',
                }}
              />
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <p className="page-label">Hello, I'm</p>
            <h1 style={{ fontSize: '3rem', lineHeight: 1.2, marginBottom: '16px' }}>
              Cassandra C.<br />Marasigan
            </h1>
            <p style={{ fontSize: '1.1rem', color: '#888', maxWidth: '480px', marginBottom: '32px' }}>
              A passionate IT student who loves building clean and modern web applications.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="/about" style={{
                padding: '12px 32px',
                background: 'linear-gradient(135deg, #c9a96e, #8b6914)',
                color: '#000', borderRadius: '6px',
                fontWeight: 700, fontSize: '0.9rem',
              }}>
                About Me
              </a>
              <a href="/contact" style={{
                padding: '12px 32px',
                border: '1px solid #333',
                color: '#aaa', borderRadius: '6px',
                fontSize: '0.9rem',
              }}>
                Contact Me
              </a>
            </div>
          </div>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px', marginTop: '80px',
        }}>
          {[
            { label: 'Pages', value: '10' },
            { label: 'Skills', value: '5' },
            { label: 'Projects', value: '6' },
          ].map(stat => (
            <div key={stat.label} className="card" style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '2rem', fontWeight: 700, color: '#c9a96e' }}>{stat.value}</p>
              <p style={{ color: '#555', fontSize: '0.85rem' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </main>
      <FooterPage />
    </div>
  )
}

export default HomePage