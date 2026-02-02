import { useState } from 'react'
import './DietPlans.css'

function DietPlans() {
  const [activePlan, setActivePlan] = useState(0)

  const dietPlans = [
    {
      id: 1,
      title: 'Weight Loss Diet',
      goal: 'Burn fat while maintaining muscle mass',
      icon: '🔥',
      color: 'red',
      calories: '1500-1800',
      meals: {
        breakfast: 'Oatmeal with berries, egg whites, green tea',
        snack1: 'Greek yogurt with almonds',
        lunch: 'Grilled chicken salad with quinoa, olive oil dressing',
        snack2: 'Apple slices with peanut butter',
        dinner: 'Baked salmon, steamed vegetables, brown rice',
        postDinner: 'Chamomile tea, cottage cheese (optional)'
      },
      tips: [
        'Create a 500-calorie deficit daily',
        'Eat protein with every meal',
        'Drink 3-4 liters of water',
        'Avoid processed foods and sugar',
        'Eat slowly and mindfully'
      ]
    },
    {
      id: 2,
      title: 'Muscle Gain Diet',
      goal: 'Build lean muscle with proper nutrition',
      icon: '💪',
      color: 'blue',
      calories: '2500-3000',
      meals: {
        breakfast: 'Whole eggs, whole wheat toast, banana, milk',
        snack1: 'Protein shake with oats and peanut butter',
        lunch: 'Chicken breast, brown rice, mixed vegetables',
        snack2: 'Tuna sandwich, nuts, fruit',
        dinner: 'Lean beef steak, sweet potato, broccoli',
        postDinner: 'Casein protein, cottage cheese with berries'
      },
      tips: [
        'Eat in a 300-500 calorie surplus',
        'Consume 1.6-2.2g protein per kg bodyweight',
        'Time carbs around workouts',
        'Never skip post-workout nutrition',
        'Get 7-9 hours of sleep for recovery'
      ]
    },
    {
      id: 3,
      title: 'Vegetarian Diet',
      goal: 'Plant-based nutrition for fitness',
      icon: '🥗',
      color: 'green',
      calories: '1800-2200',
      meals: {
        breakfast: 'Tofu scramble, whole grain toast, fruit smoothie',
        snack1: 'Hummus with vegetable sticks',
        lunch: 'Lentil curry, quinoa, roasted vegetables',
        snack2: 'Mixed nuts, protein bar',
        dinner: 'Black bean tacos, avocado, Greek salad',
        postDinner: 'Almond milk, chia pudding'
      },
      tips: [
        'Combine proteins for complete amino acids',
        'Include B12 and iron supplements',
        'Eat variety of colorful vegetables',
        'Include healthy fats from nuts and seeds',
        'Consider plant-based protein powder'
      ]
    },
    {
      id: 4,
      title: 'High-Protein Diet',
      goal: 'Maximum protein intake for athletes',
      icon: '🥩',
      color: 'red',
      calories: '2200-2800',
      meals: {
        breakfast: '4 egg omelette with cheese, turkey bacon, protein shake',
        snack1: 'Cottage cheese with seeds, beef jerky',
        lunch: 'Double chicken breast, rice, vegetables',
        snack2: 'Protein bar, hard-boiled eggs',
        dinner: 'Grilled fish, lean steak, green vegetables',
        postDinner: 'Casein shake, Greek yogurt'
      },
      tips: [
        'Target 2g+ protein per kg bodyweight',
        'Spread protein across 5-6 meals',
        'Include both animal and plant proteins',
        'Stay hydrated for kidney health',
        'Pair with strength training program'
      ]
    }
  ]

  return (
    <section id="diet" className="diet-plans section">
      <div className="container">
        <div className="section-title">
          <h2>Diet Plans & Nutrition</h2>
          <p>Fuel your fitness journey with our expert nutrition guidance</p>
          <div className="accent-line"></div>
        </div>
        
        <div className="diet-tabs">
          {dietPlans.map((plan, index) => (
            <button
              key={plan.id}
              className={`diet-tab ${activePlan === index ? 'active' : ''} tab-${plan.color}`}
              onClick={() => setActivePlan(index)}
            >
              <span className="tab-icon">{plan.icon}</span>
              <span className="tab-title">{plan.title}</span>
            </button>
          ))}
        </div>

        <div className="diet-content">
          <div className={`diet-card diet-${dietPlans[activePlan].color}`}>
            <div className="diet-header">
              <div className="diet-icon">{dietPlans[activePlan].icon}</div>
              <div className="diet-info">
                <h3>{dietPlans[activePlan].title}</h3>
                <p className="diet-goal">{dietPlans[activePlan].goal}</p>
                <span className="diet-calories">
                  Daily Calories: {dietPlans[activePlan].calories} kcal
                </span>
              </div>
            </div>

            <div className="diet-body">
              <div className="meals-section">
                <h4>Sample Daily Meals</h4>
                <div className="meals-grid">
                  <div className="meal-item">
                    <span className="meal-time">🌅 Breakfast</span>
                    <p>{dietPlans[activePlan].meals.breakfast}</p>
                  </div>
                  <div className="meal-item">
                    <span className="meal-time">🍎 Morning Snack</span>
                    <p>{dietPlans[activePlan].meals.snack1}</p>
                  </div>
                  <div className="meal-item">
                    <span className="meal-time">🍽️ Lunch</span>
                    <p>{dietPlans[activePlan].meals.lunch}</p>
                  </div>
                  <div className="meal-item">
                    <span className="meal-time">🥜 Afternoon Snack</span>
                    <p>{dietPlans[activePlan].meals.snack2}</p>
                  </div>
                  <div className="meal-item">
                    <span className="meal-time">🌙 Dinner</span>
                    <p>{dietPlans[activePlan].meals.dinner}</p>
                  </div>
                  <div className="meal-item">
                    <span className="meal-time">😴 Post-Dinner</span>
                    <p>{dietPlans[activePlan].meals.postDinner}</p>
                  </div>
                </div>
              </div>

              <div className="tips-section">
                <h4>Nutrition Tips</h4>
                <ul className="tips-list">
                  {dietPlans[activePlan].tips.map((tip, index) => (
                    <li key={index}>
                      <span className="tip-check">✓</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="diet-footer">
              <a href="#contact" className="btn btn-primary">Get Personalized Diet Plan</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DietPlans
