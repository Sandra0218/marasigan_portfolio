import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

const contacts = [
  { icon: '📧', label: 'Email', value: 'cassandramarasigan20@gmail.com' },
  { icon: '📘', label: 'Facebook', value: 'facebook.com/cassandra.marasigan.904' },
  { icon: '🐙', label: 'GitHub', value: 'github.com/Sandra0218' },
  { icon: '💼', label: 'Instagram', value: 'instagram.com/cassio_san17/' },
]

function ContactPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ minHeight: '80vh', maxWidth: '700px', margin: '0 auto', padding: '80px 40px' }}>
        <p className="page-label">Get In Touch</p>
        <h1>Contact Me</h1>
        <p style={{ marginBottom: '40px' }}>Feel free to reach out anytime. I'd love to connect!</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {contacts.map(c => (
            <div key={c.label} className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontSize: '1.5rem' }}>{c.icon}</span>
              <div>
                <p style={{ color: '#c9a96e', fontSize: '0.75rem', letterSpacing: '1px' }}>{c.label.toUpperCase()}</p>
                <p style={{ color: '#ccc' }}>{c.value}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
      <FooterPage />
    </div>
  )
}

export default ContactPage