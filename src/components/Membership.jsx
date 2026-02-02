import './Membership.css'

function Membership() {
  const plans = [
    {
      id: 1,
      name: 'Monthly',
      price: 49,
      period: '/month',
      popular: false,
      features: [
        'Full Gym Access',
        'Locker Room Access',
        'Basic Equipment',
        'Fitness Assessment',
        '2 Group Classes/week'
      ],
      notIncluded: [
        'Personal Training',
        'Nutrition Consultation',
        'Sauna & Steam'
      ]
    },
    {
      id: 2,
      name: 'Quarterly',
      price: 129,
      period: '/3 months',
      popular: true,
      savings: 'Save 12%',
      features: [
        'Full Gym Access 24/7',
        'Locker Room Access',
        'All Equipment Access',
        'Monthly Fitness Assessment',
        'Unlimited Group Classes',
        '2 Personal Training Sessions',
        'Basic Nutrition Plan'
      ],
      notIncluded: [
        'Sauna & Steam'
      ]
    },
    {
      id: 3,
      name: 'Annual',
      price: 449,
      period: '/year',
      popular: false,
      savings: 'Save 25%',
      features: [
        'Full Gym Access 24/7',
        'Premium Locker Room',
        'All Equipment Access',
        'Weekly Fitness Assessment',
        'Unlimited Group Classes',
        '12 Personal Training Sessions',
        'Custom Nutrition Plan',
        'Sauna & Steam Access',
        'Guest Passes (4/month)',
        'Workout Apparel Kit'
      ],
      notIncluded: []
    }
  ]

  return (
    <section id="membership" className="membership section">
      <div className="container">
        <div className="section-title">
          <h2>Membership Plans</h2>
          <p>Choose the perfect plan to start your fitness journey</p>
          <div className="accent-line"></div>
        </div>

        <div className="plans-grid">
          {plans.map((plan) => (
            <div key={plan.id} className={`plan-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              {plan.savings && <div className="savings-badge">{plan.savings}</div>}
              
              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="currency">$</span>
                  <span className="amount">{plan.price}</span>
                  <span className="period">{plan.period}</span>
                </div>
              </div>

              <div className="plan-features">
                <ul className="features-list">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="included">
                      <span className="check">✓</span>
                      {feature}
                    </li>
                  ))}
                  {plan.notIncluded.map((feature, index) => (
                    <li key={index} className="not-included">
                      <span className="cross">✕</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="plan-cta">
                <a 
                  href="#contact" 
                  className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
                >
                  Join Now
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="membership-note">
          <p>💡 All plans include a <strong>7-day free trial</strong>. No commitment required.</p>
          <p>Questions? <a href="#contact">Contact us</a> for custom corporate packages.</p>
        </div>
      </div>
    </section>
  )
}

export default Membership
