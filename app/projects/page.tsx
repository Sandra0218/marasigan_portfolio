import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

const projects = [
  { title: 'Portfolio Website', desc: 'A personal portfolio built with Next.js and TypeScript.', tech: ['Next.js', 'TypeScript', 'CSS'] },
  { title: 'Portfolio Website 1', desc: 'A personal portfolio built with HTML, CSS, and JavaScript.', tech: ['HTML', 'CSS', 'JavaScript'] },
  { title: 'Restaurant Reservation System', desc: 'A commissioned website built with HTML, CSS, and Bootstrap.', tech: ['HTML', 'CSS', 'Bootstrap'] },
  { title: 'Registrar Portal', desc: 'A system built with the development tool XAMPP.', tech: ['PHP', 'MySQL', 'JavaScript'] },
  { title: 'PLSP Webpages', desc: 'A school webpage built with HTML and CSS.', tech: ['HTML', 'CSS'] },
  { title: 'Data Collection Methods', desc: 'A web-based PowerPoint.', tech: ['HTML', 'CSS', 'JavaScript'] },
]

function ProjectsPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ minHeight: '80vh', maxWidth: '900px', margin: '0 auto', padding: '80px 40px' }}>
        <p className="page-label">What I've Built</p>
        <h1>Projects</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginTop: '40px' }}>
          {projects.map(project => (
            <div key={project.title} className="card">
              <div style={{
                width: '40px', height: '40px', borderRadius: '8px',
                background: 'linear-gradient(135deg, #c9a96e, #8b6914)',
                marginBottom: '16px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.2rem',
           }}>
                🏆
              </div>
              <h2>{project.title}</h2>
              <p style={{ marginBottom: '16px' }}>{project.desc}</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {project.tech.map(t => (
                  <span key={t} style={{
                    padding: '4px 12px', background: '#1e1e1e',
                    border: '1px solid #2e2e2e', borderRadius: '99px',
                    fontSize: '0.75rem', color: '#c9a96e',
                  }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
      <FooterPage />
    </div>
  )
}

export default ProjectsPage