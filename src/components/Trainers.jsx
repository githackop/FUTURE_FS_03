import './Trainers.css'

function Trainers() {
  const trainers = [
    {
      id: 1,
      name: 'Marcus Johnson',
      role: 'Head Trainer',
      specialization: 'Strength & Conditioning',
      certifications: ['NASM-CPT', 'CSCS', 'CrossFit L3'],
      experience: '12 Years',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZr1kRdlHFovOeEKBtNAlomG5QmpZuMKxD0Q&s',
      social: { instagram: '#', twitter: '#', linkedin: '#' }
    },
    {
      id: 2,
      name: 'Sarah Williams',
      role: 'Yoga & Wellness Coach',
      specialization: 'Yoga, Pilates & Mindfulness',
      certifications: ['RYT-500', 'ACE-CPT', 'Pilates Certified'],
      experience: '8 Years',
      image: 'https://plus.unsplash.com/premium_photo-1664910203260-144fdad59ea2?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z3ltJTIwcXVvdGV8ZW58MHx8MHx8fDA%3D',
      social: { instagram: '#', twitter: '#', linkedin: '#' }
    },
    {
      id: 3,
      name: 'Mike Chen',
      role: 'CrossFit Coach',
      specialization: 'CrossFit & HIIT',
      certifications: ['CrossFit L4', 'USAW L2', 'Precision Nutrition'],
      experience: '10 Years',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWMN_wUTZKb0aSLMWQrbK635IhCRA0Pm0hAA&s',
      social: { instagram: '#', twitter: '#', linkedin: '#' }
    },
    {
      id: 4,
      name: 'Emily Rodriguez',
      role: 'Nutrition Specialist',
      specialization: 'Weight Loss & Nutrition',
      certifications: ['RD', 'PN Level 2', 'ACE Health Coach'],
      experience: '7 Years',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80',
      social: { instagram: '#', twitter: '#', linkedin: '#' }
    }
  ]

  return (
    <section id="trainers" className="trainers section">
      <div className="container">
        <div className="section-title">
          <h2>Meet Our Expert Trainers</h2>
          <p>Dedicated professionals committed to your fitness success</p>
          <div className="accent-line"></div>
        </div>
        
        <div className="trainers-grid">
          {trainers.map((trainer) => (
            <div key={trainer.id} className="trainer-card">
              <div className="trainer-image">
                <img src={trainer.image} alt={trainer.name} />
                <div className="trainer-social">
                  <a href={trainer.social.instagram} aria-label="Instagram">📷</a>
                  <a href={trainer.social.twitter} aria-label="Twitter">🐦</a>
                  <a href={trainer.social.linkedin} aria-label="LinkedIn">💼</a>
                </div>
              </div>
              <div className="trainer-info">
                <h3 className="trainer-name">{trainer.name}</h3>
                <span className="trainer-role">{trainer.role}</span>
                <div className="trainer-details">
                  <div className="detail-item">
                    <span className="detail-label">Specialization</span>
                    <span className="detail-value">{trainer.specialization}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Experience</span>
                    <span className="detail-value">{trainer.experience}</span>
                  </div>
                </div>
                <div className="trainer-certs">
                  {trainer.certifications.map((cert, index) => (
                    <span key={index} className="cert-badge">{cert}</span>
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

export default Trainers
