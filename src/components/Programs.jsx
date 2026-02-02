import './Programs.css'

function Programs() {
  const programs = [
    {
      id: 1,
      title: 'Strength Training',
      description: 'Build muscle, increase strength, and transform your physique with our comprehensive weight training programs.',
      image: 'https://media.post.rvohealth.io/wp-content/uploads/2020/07/woman-lifting-weights-1200x628-facebook-1200x628.jpg',
      features: ['Free Weights', 'Machines', 'Progressive Overload'],
      color: 'red'
    },
    {
      id: 2,
      title: 'Cardio Workouts',
      description: 'Improve cardiovascular health, burn calories, and boost endurance with varied cardio training options.',
      image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600&q=80',
      features: ['Treadmills', 'HIIT', 'Cycling'],
      color: 'blue'
    },
    {
      id: 3,
      title: 'Weight Loss',
      description: 'Achieve your weight loss goals with personalized programs combining exercise and nutrition guidance.',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
      features: ['Fat Burn', 'Metabolism Boost', 'Diet Plans'],
      color: 'green'
    },
    {
      id: 4,
      title: 'Muscle Gain',
      description: 'Pack on lean muscle mass with hypertrophy-focused training and optimal nutrition strategies.',
      image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
      features: ['Hypertrophy', 'Nutrition', 'Recovery'],
      color: 'red'
    },
    {
      id: 5,
      title: 'Yoga & Zumba',
      description: 'Find balance, flexibility, and joy through our relaxing yoga sessions and energetic Zumba classes.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
      features: ['Flexibility', 'Mindfulness', 'Fun'],
      color: 'blue'
    },
    {
      id: 6,
      title: 'CrossFit',
      description: 'Challenge yourself with high-intensity functional movements that build overall fitness and mental toughness.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG6iP4Up7MMg7Fti6ReQlNxrY2JFjSNL2NQg&s',
      features: ['Functional', 'Intensity', 'Community'],
      color: 'green'
    }
  ]

  return (
    <section id="programs" className="programs section">
      <div className="container">
        <div className="section-title">
          <h2>Our Programs & Services</h2>
          <p>Discover the perfect program tailored to your fitness goals</p>
          <div className="accent-line"></div>
        </div>
        
        <div className="programs-grid">
          {programs.map((program) => (
            <div key={program.id} className={`program-card program-${program.color}`}>
              <div className="program-image">
                <img src={program.image} alt={program.title} />
                <div className="program-overlay">
                  <a href="#contact" className="btn btn-primary">Join Program</a>
                </div>
              </div>
              <div className="program-content">
                <h3 className="program-title">{program.title}</h3>
                <p className="program-description">{program.description}</p>
                <div className="program-features">
                  {program.features.map((feature, index) => (
                    <span key={index} className="feature-tag">{feature}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Programs
