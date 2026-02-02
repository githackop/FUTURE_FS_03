import { useState } from 'react'
import './Testimonials.css'

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Michael Roberts',
      role: 'IT Professional',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      weightLoss: '-25 kg',
      duration: '8 months',
      quote: 'PowerHouse changed my life completely. After years of sedentary work, I was overweight and unhealthy. The trainers here designed a perfect program for me. I lost 25 kg in 8 months and gained confidence I never knew I had!',
      rating: 5
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Marketing Manager',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      weightLoss: '-18 kg',
      duration: '6 months',
      quote: 'As a busy professional, I thought I had no time for fitness. PowerHouse proved me wrong. Their flexible schedules and personalized approach helped me lose 18 kg while managing my career. The nutrition guidance was a game-changer!',
      rating: 5
    },
    {
      id: 3,
      name: 'David Chen',
      role: 'College Student',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
      weightLoss: '+12 kg muscle',
      duration: '10 months',
      quote: 'I joined PowerHouse as a skinny 19-year-old wanting to build muscle. The trainers taught me proper form, nutrition, and patience. I gained 12 kg of lean muscle and now feel stronger than ever. Best investment in myself!',
      rating: 5
    },
    {
      id: 4,
      name: 'Sarah Mitchell',
      role: 'Stay-at-home Mom',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      weightLoss: '-22 kg',
      duration: '7 months',
      quote: 'After having my second child, I struggled to get back in shape. The supportive community at PowerHouse and the amazing Zumba classes made fitness fun again. I lost 22 kg and regained my energy to keep up with my kids!',
      rating: 5
    }
  ]

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <div className="section-title">
          <h2>Success Stories</h2>
          <p>Real transformations from our dedicated members</p>
          <div className="accent-line"></div>
        </div>

        <div className="testimonials-container">
          <button className="nav-btn prev" onClick={prevTestimonial}>❮</button>
          
          <div className="testimonial-card">
            <div className="testimonial-image">
              <img src={testimonials[activeIndex].image} alt={testimonials[activeIndex].name} />
            </div>
            <div className="testimonial-content">
              <div className="testimonial-rating">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>
              <blockquote className="testimonial-quote">
                "{testimonials[activeIndex].quote}"
              </blockquote>
              <div className="testimonial-results">
                <div className="result-item">
                  <span className="result-value">{testimonials[activeIndex].weightLoss}</span>
                  <span className="result-label">Transformation</span>
                </div>
                <div className="result-item">
                  <span className="result-value">{testimonials[activeIndex].duration}</span>
                  <span className="result-label">Duration</span>
                </div>
              </div>
              <div className="testimonial-author">
                <h4>{testimonials[activeIndex].name}</h4>
                <span>{testimonials[activeIndex].role}</span>
              </div>
            </div>
          </div>

          <button className="nav-btn next" onClick={nextTestimonial}>❯</button>
        </div>

        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>

        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-number">5000+</span>
            <span className="stat-label">Happy Members</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">50,000+</span>
            <span className="stat-label">Kg Lost</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">98%</span>
            <span className="stat-label">Satisfaction</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">4.9</span>
            <span className="stat-label">Average Rating</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
