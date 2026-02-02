import './About.css'

function About() {
  const features = [
    {
      icon: '🏆',
      title: 'Award Winning',
      description: 'Recognized as the best fitness center in the region for 5 consecutive years.'
    },
    {
      icon: '💪',
      title: 'Modern Equipment',
      description: 'State-of-the-art machines and free weights from top global brands.'
    },
    {
      icon: '👨‍🏫',
      title: 'Expert Trainers',
      description: 'Certified professionals with years of experience in fitness coaching.'
    },
    {
      icon: '🕐',
      title: '24/7 Access',
      description: 'Train whenever suits your schedule with round-the-clock gym access.'
    },
    {
      icon: '🍎',
      title: 'Nutrition Guidance',
      description: 'Personalized diet plans crafted by certified nutritionists.'
    },
    {
      icon: '👥',
      title: 'Community Spirit',
      description: 'Join a supportive community that motivates and inspires you.'
    }
  ]

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <span className="about-label">About Us</span>
            <h2 className="about-title">
              More Than Just a Gym – We're Your 
              <span className="text-red"> Fitness Family</span>
            </h2>
            <p className="about-text">
              Founded in 2014, PowerHouse Gym has been transforming lives for over a decade. 
              What started as a small fitness studio has grown into the region's premier 
              fitness destination, trusted by over 5,000 members.
            </p>
            <p className="about-text">
              Our mission is simple: to provide an inclusive, motivating environment where 
              everyone – from beginners to elite athletes – can achieve their fitness goals. 
              We believe in personalized attention, science-based training, and building 
              lasting habits for a healthier life.
            </p>
            <div className="about-highlights">
              <div className="highlight">
                <span className="highlight-number">10+</span>
                <span className="highlight-text">Years of Excellence</span>
              </div>
              <div className="highlight">
                <span className="highlight-number">15,000</span>
                <span className="highlight-text">Sq. Ft. Facility</span>
              </div>
              <div className="highlight">
                <span className="highlight-number">98%</span>
                <span className="highlight-text">Client Satisfaction</span>
              </div>
            </div>
            <a href="#contact" className="btn btn-primary">Start Your Journey</a>
          </div>
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80" 
              alt="PowerHouse Gym Interior"
            />
            <div className="about-image-badge">
              <span className="badge-number">5000+</span>
              <span className="badge-text">Happy Members</span>
            </div>
          </div>
        </div>
        
        <div className="features-section">
          <div className="section-title">
            <h2>Why Choose PowerHouse?</h2>
            <div className="accent-line"></div>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <span className="feature-icon">{feature.icon}</span>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
