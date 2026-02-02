import { useState } from 'react'
import './Gallery.css'

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
      alt: 'Main Gym Floor',
      category: 'Gym Floor'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
      alt: 'Weight Training Area',
      category: 'Weights'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80',
      alt: 'Cardio Section',
      category: 'Cardio'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
      alt: 'Group Fitness Class',
      category: 'Classes'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80',
      alt: 'CrossFit Area',
      category: 'CrossFit'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      alt: 'Boxing Ring',
      category: 'Boxing'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&q=80',
      alt: 'Yoga Studio',
      category: 'Yoga'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80',
      alt: 'Personal Training',
      category: 'Training'
    }
  ]

  return (
    <section id="gallery" className="gallery section">
      <div className="container">
        <div className="section-title">
          <h2>Gym Tour & Gallery</h2>
          <p>Take a virtual tour of our world-class facilities</p>
          <div className="accent-line"></div>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <div 
              key={image.id} 
              className="gallery-item"
              onClick={() => setSelectedImage(image)}
            >
              <img src={image.src} alt={image.alt} />
              <div className="gallery-overlay">
                <span className="gallery-category">{image.category}</span>
                <span className="gallery-zoom">🔍</span>
              </div>
            </div>
          ))}
        </div>

        {selectedImage && (
          <div className="lightbox" onClick={() => setSelectedImage(null)}>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button className="lightbox-close" onClick={() => setSelectedImage(null)}>×</button>
              <img src={selectedImage.src} alt={selectedImage.alt} />
              <div className="lightbox-caption">
                <h4>{selectedImage.alt}</h4>
                <span>{selectedImage.category}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Gallery
