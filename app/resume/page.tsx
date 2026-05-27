import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function ResumePage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ minHeight: '80vh', maxWidth: '800px', margin: '0 auto', padding: '80px 40px' }}>
        <p className="page-label">My Resume</p>
        <h1>Resume / CV</h1>
        <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {[
            { section: '👤 Personal Information', content: ['Cassandra C. Marasigan', 'cassandramarasigan20@gmail.com', 'Philippines'] },
            { section: '🎓 Education', content: ['BS Information Technology', 'Pamantasan ng Lungsod ng San Pablo – 2024 to Present'] },
            { section: '💡 Skills', content: ['HTML, CSS, JavaScript, Next.js, TypeScript'] },
            { section: '💼 Experience', content: ['Went to Brgy. San Roque for Work Immersion.'] },
          ].map(item => (
            <div key={item.section} className="card">
              <h2 style={{ marginBottom: '12px' }}>{item.section}</h2>
              {item.content.map((line, i) => (
                <p key={i} style={{ marginBottom: '4px' }}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </main>
      <FooterPage />
    </div>
  )
}

export default ResumePage