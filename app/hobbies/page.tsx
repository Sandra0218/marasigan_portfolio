import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

const hobbies = [
  { name: 'Reading Books', icon: '📚' },
  { name: 'Listening to Music', icon: '🎵' },
  { name: 'Watching Movies', icon: '🎬' },
  { name: 'Coding Projects', icon: '💻' },
  { name: 'Traveling', icon: '✈️' },
  { name: 'Photography', icon: '📷' },
]

function HobbiesPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ minHeight: '80vh', maxWidth: '900px', margin: '0 auto', padding: '80px 40px' }}>
        <p className="page-label">What I Enjoy</p>
        <h1>Hobbies</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginTop: '40px' }}>
          {hobbies.map(hobby => (
            <div key={hobby.name} className="card" style={{ textAlign: 'center', padding: '32px 20px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{hobby.icon}</div>
              <p style={{ color: '#fff', fontWeight: 500 }}>{hobby.name}</p>
            </div>
          ))}
        </div>
      </main>
      <FooterPage />
    </div>
  )
}

export default HobbiesPage