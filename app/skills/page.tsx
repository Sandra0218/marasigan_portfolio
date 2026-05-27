import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

const skills = [
  { name: 'HTML & CSS', level: '90%' },
  { name: 'JavaScript', level: '55%' },
  { name: 'Next.js', level: '40%' },
  { name: 'TypeScript', level: '40%' },
  { name: 'Git & GitHub', level: '60%' },
]

function SkillsPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ minHeight: '80vh', maxWidth: '800px', margin: '0 auto', padding: '80px 40px' }}>
        <p className="page-label">What I Know</p>
        <h1>Skills</h1>
        <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {skills.map(skill => (
            <div key={skill.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#fff', fontWeight: 500 }}>{skill.name}</span>
                <span style={{ color: '#c9a96e', fontSize: '0.85rem' }}>{skill.level}</span>
              </div>
              <div style={{ background: '#1a1a1a', borderRadius: '99px', height: '6px' }}>
                <div style={{
                  width: skill.level, height: '6px',
                  background: 'linear-gradient(90deg, #c9a96e, #8b6914)',
                  borderRadius: '99px',
                }} />
              </div>
            </div>
          ))}
        </div>
      </main>
      <FooterPage />
    </div>
  )
}

export default SkillsPage