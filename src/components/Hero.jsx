import './Hero.css'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-badge">Welcome to PowerHouse Gym</div>
        <h1 className="hero-title">
          Transform Your <span className="text-red">Body</span>,<br />
          Transform Your <span className="text-green">Life</span>
        </h1>
        <p className="hero-subtitle">
          Join the premier fitness destination where champions are made. 
          Expert trainers, state-of-the-art equipment, and a community 
          dedicated to helping you achieve your fitness goals.
        </p>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">10+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat">
            <span className="stat-number">5000+</span>
            <span className="stat-label">Happy Members</span>
          </div>
          <div className="stat">
            <span className="stat-number">50+</span>
            <span className="stat-label">Expert Trainers</span>
          </div>
        </div>
        <div className="hero-buttons">
          <a href="#membership" className="btn btn-primary">Join Now</a>
          <a href="#contact" className="btn btn-secondary">Book Free Trial</a>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll Down</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  )
}

export default Hero
