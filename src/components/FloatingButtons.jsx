import { useState, useEffect } from 'react'
import './FloatingButtons.css'

function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="floating-buttons">
      <a 
        href="https://wa.me/12125551234" 
        className="floating-btn whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        💬
      </a>
      
      <a 
        href="#membership" 
        className="floating-btn join"
        aria-label="Join Now"
      >
        Join Now
      </a>

      {showScrollTop && (
        <button 
          className="floating-btn scroll-top"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </div>
  )
}

export default FloatingButtons
