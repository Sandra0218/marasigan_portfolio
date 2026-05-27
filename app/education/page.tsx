import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

const education = [
  { level: 'College', school: 'Pamantasan ng Lungsod ng San Pablo', course: 'BS Information Technology', year: '2024 – Present' },
  { level: 'Senior High School', school: 'Crecencia Drucila Lopez Senior High School', course: 'ICT Strand', year: '2022 – 2024' },
  { level: 'Junior High School', school: 'Del Remedio National High School', course: '', year: '2018 – 2022' },
]

function EducationPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ minHeight: '80vh', maxWidth: '800px', margin: '0 auto', padding: '80px 40px' }}>
        <p className="page-label">My Background</p>
        <h1>Educational Background</h1>
        <div style={{ marginTop: '40px', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '15px', top: 0, bottom: 0, width: '2px', background: '#1e1e1e' }} />
          {education.map((edu, i) => (
            <div key={i} style={{ display: 'flex', gap: '32px', marginBottom: '32px', position: 'relative' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg, #c9a96e, #8b6914)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.75rem', fontWeight: 700, color: '#000', zIndex: 1,
              }}>
                {i + 1}
              </div>
              <div className="card" style={{ flex: 1 }}>
                <p style={{ color: '#c9a96e', fontSize: '0.75rem', letterSpacing: '2px', marginBottom: '4px' }}>{edu.level.toUpperCase()}</p>
                <h2 style={{ marginBottom: '4px' }}>{edu.school}</h2>
                {edu.course && <p style={{ marginBottom: '4px' }}>{edu.course}</p>}
                <p style={{ color: '#555', fontSize: '0.82rem' }}>{edu.year}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
      <FooterPage />
    </div>
  )
}

export default EducationPage