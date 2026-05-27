import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function AboutPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ minHeight: '80vh', maxWidth: '800px', margin: '0 auto', padding: '80px 40px' }}>
        <p className="page-label">Who I Am</p>
        <h1>About Me</h1>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 2fr',
          gap: '40px', marginTop: '40px', alignItems: 'start',
        }}>
          <img
            src="/profile.jpg"
            alt="Cassandra"
            style={{
              width: '100%', borderRadius: '12px',
              border: '1px solid #222', objectFit: 'cover',
            }}
          />
          <div>
            <div className="card" style={{ marginBottom: '16px' }}>
              <h2>Who am I?</h2>
              <p>Hi! I'm <strong style={{ color: '#fff' }}>Cassandra C. Marasigan</strong>, a passionate student taking up Integrative Programming and Technology.</p>
            </div>
            <div className="card" style={{ marginBottom: '16px' }}>
              <h2>What I do?</h2>
              <p>I love building web applications and learning new technologies. I am hardworking, detail-oriented, and always eager to grow.</p>
            </div>
            <div className="card">
              <h2>My Goal</h2>
              <p>To become a skilled full-stack developer and create meaningful digital experiences.</p>
            </div>
          </div>
        </div>
      </main>
      <FooterPage />
    </div>
  )
}

export default AboutPage