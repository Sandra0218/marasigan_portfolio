'use client'
import { useEffect, useState } from 'react'

function HeaderPage() {
  const pages = ['home','about','skills','projects','hobbies','education','achievements','resume','contact','gallery']
  const [activePage, setActivePage] = useState('')

  useEffect(() => {
    const path = window.location.pathname.replace('/', '')
    setActivePage(path)
  }, [])

  return (
    <header style={{ background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #1e1e1e', padding: '18px 60px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
      <span style={{ fontSize: '1.1rem', color: '#c9a96e', fontWeight: 700, letterSpacing: '1px' }}>CCM</span>
      <nav style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {pages.map(page => (
          <a key={page} href={`/${page}`} className={activePage === page ? 'active' : ''}>{page}</a>
        ))}
      </nav>
    </header>
  )
}

export default HeaderPage