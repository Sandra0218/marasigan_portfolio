import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

const achievements = [
  { title: 'Academic Excellence Award', org: 'Crecencia Drucila Lopez Senior High School', year: '2024' },
  { title: 'Best in Research', org: 'Crecencia Drucila Lopez Senior High School', year: '2024' },
  { title: 'TVL - Best Festival Dance', org: 'Crecencia Drucila Lopez Senior High School', year: '2024' },
  { title: 'National Certificate 2 Passer', org: 'The Big Five Training and Assessment Center', year: '2024' },
  { title: 'Excellence Award (Top 8 - Basic CDT ROTC)', org: 'Pamantasan ng Lungsod ng San Pablo', year: '2025' },
  { title: 'Masendan and masee ang exclusive pic ni Trix', org: 'Trixiee', year: '2026' },
]

function AchievementsPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ minHeight: '80vh', maxWidth: '900px', margin: '0 auto', padding: '80px 40px' }}>
        <p className="page-label">My Wins</p>
        <h1>Achievements & Awards</h1>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
          marginTop: '40px',
        }}>
          {achievements.map((a, i) => (
            <div key={i} className="card">
             <div style={{
              width: '40px', height: '40px', borderRadius: '8px',
              background: 'linear-gradient(135deg, #c9a96e, #8b6914)',
              marginBottom: '16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
             fontSize: '1.2rem',
        }}>
             🏆
            </div>
              <h2>{a.title}</h2>
              <p style={{ marginBottom: '16px' }}>{a.org}</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{
                  padding: '4px 12px', background: '#1e1e1e',
                  border: '1px solid #2e2e2e', borderRadius: '99px',
                  fontSize: '0.75rem', color: '#c9a96e',
                }}>{a.year}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
      <FooterPage />
    </div>
  )
}

export default AchievementsPage