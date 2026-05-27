import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

const photos = [
  { src: '/photo1.jpg', alt: 'Photo 1' },
  { src: '/photo2.jpg', alt: 'Photo 2' },
  { src: '/photo3.jpg', alt: 'Photo 3' },
  { src: '/photo4.jpg', alt: 'Photo 4' },
  { src: '/photo5.jpg', alt: 'Photo 5' },
  { src: '/photo6.jpg', alt: 'Photo 6' },
  { src: '/photo7.jpg', alt: 'Photo 7' },
  { src: '/photo8.jpg', alt: 'Photo 8' },
]

function GalleryPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ minHeight: '80vh', maxWidth: '1000px', margin: '0 auto', padding: '80px 40px' }}>
        <p className="page-label">My Moments</p>
        <h1>Gallery</h1>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px', marginTop: '40px',
        }}>
          {photos.map((photo, i) => (
            <div key={i} style={{
              borderRadius: '12px', overflow: 'hidden',
              border: '1px solid #1e1e1e',
              transition: 'transform 0.3s ease',
            }}>
              <img
                src={photo.src}
                alt={photo.alt}
                style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }}
              />
            </div>
          ))}
        </div>
      </main>
      <FooterPage />
    </div>
  )
}

export default GalleryPage