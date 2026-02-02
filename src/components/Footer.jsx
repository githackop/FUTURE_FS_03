import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <a href="#home" className="footer-logo">
              <span className="logo-icon">💪</span>
              <span className="logo-text">
                <span className="logo-power">POWER</span>
                <span className="logo-house">HOUSE</span>
              </span>
            </a>
            <p>
              Transform your body and life at PowerHouse Gym. We provide 
              world-class facilities, expert trainers, and a supportive 
              community to help you achieve your fitness goals.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="YouTube">▶️</a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#programs">Programs</a></li>
              <li><a href="#trainers">Trainers</a></li>
              <li><a href="#membership">Membership</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Programs</h4>
            <ul>
              <li><a href="#programs">Strength Training</a></li>
              <li><a href="#programs">Cardio Workouts</a></li>
              <li><a href="#programs">Weight Loss</a></li>
              <li><a href="#programs">Yoga & Zumba</a></li>
              <li><a href="#programs">CrossFit</a></li>
              <li><a href="#diet">Diet Plans</a></li>
            </ul>
          </div>

          <div className="footer-hours">
            <h4>Opening Hours</h4>
            <ul className="hours-list">
              <li>
                <span>Monday - Friday</span>
                <span>5:00 AM - 11:00 PM</span>
              </li>
              <li>
                <span>Saturday</span>
                <span>6:00 AM - 10:00 PM</span>
              </li>
              <li>
                <span>Sunday</span>
                <span>7:00 AM - 9:00 PM</span>
              </li>
            </ul>
            <div className="footer-cta">
              <a href="#contact" className="btn btn-primary">Join Now</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} PowerHouse Gym. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
