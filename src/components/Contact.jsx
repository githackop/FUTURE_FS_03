import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'general',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({ name: '', email: '', phone: '', interest: 'general', message: '' })
  }

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-title">
          <h2>Contact Us</h2>
          <p>Book your free trial or get in touch with us</p>
          <div className="accent-line"></div>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-card">
              <span className="info-icon">📍</span>
              <div className="info-content">
                <h4>Visit Us</h4>
                <p>123 Fitness Avenue, Downtown</p>
                <p>New York, NY 10001</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon">📞</span>
              <div className="info-content">
                <h4>Call Us</h4>
                <a href="tel:+12125551234">+1 (212) 555-1234</a>
                <p>Mon-Sat: 6AM - 10PM</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon">✉️</span>
              <div className="info-content">
                <h4>Email Us</h4>
                <a href="mailto:info@powerhousegym.com">info@powerhousegym.com</a>
                <p>We reply within 24 hours</p>
              </div>
            </div>

            <div className="info-card whatsapp">
              <span className="info-icon">💬</span>
              <div className="info-content">
                <h4>WhatsApp</h4>
                <a href="https://wa.me/12125551234" target="_blank" rel="noopener noreferrer">
                  Chat with us now
                </a>
                <p>Quick responses guaranteed</p>
              </div>
            </div>

            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425872426977!3d40.74076987138956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1690000000000!5m2!1sen!2sus"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: '15px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="PowerHouse Gym Location"
              ></iframe>
            </div>
          </div>

          <div className="contact-form-container">
            <h3>Book Your Free Trial</h3>
            <p>Fill out the form below and we'll get back to you within 24 hours.</p>

            {submitted && (
              <div className="success-message">
                <span>✅</span>
                Thank you! We'll contact you soon to schedule your free trial.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>I'm Interested In</label>
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({...formData, interest: e.target.value})}
                >
                  <option value="general">General Inquiry</option>
                  <option value="trial">Free Trial</option>
                  <option value="membership">Membership Plans</option>
                  <option value="personal">Personal Training</option>
                  <option value="group">Group Classes</option>
                  <option value="nutrition">Nutrition Consultation</option>
                </select>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  placeholder="Tell us about your fitness goals..."
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
