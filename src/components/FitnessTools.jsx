import { useState } from 'react'
import './FitnessTools.css'

function FitnessTools() {
  const [bmiData, setBmiData] = useState({ height: '', weight: '' })
  const [bmiResult, setBmiResult] = useState(null)
  
  const [calorieData, setCalorieData] = useState({
    age: '',
    gender: 'male',
    height: '',
    weight: '',
    activity: 'moderate'
  })
  const [calorieResult, setCalorieResult] = useState(null)

  const calculateBMI = (e) => {
    e.preventDefault()
    const height = parseFloat(bmiData.height) / 100
    const weight = parseFloat(bmiData.weight)
    
    if (height > 0 && weight > 0) {
      const bmi = (weight / (height * height)).toFixed(1)
      let category = ''
      let color = ''
      
      if (bmi < 18.5) {
        category = 'Underweight'
        color = 'blue'
      } else if (bmi < 25) {
        category = 'Normal Weight'
        color = 'green'
      } else if (bmi < 30) {
        category = 'Overweight'
        color = 'yellow'
      } else {
        category = 'Obese'
        color = 'red'
      }
      
      setBmiResult({ bmi, category, color })
    }
  }

  const calculateCalories = (e) => {
    e.preventDefault()
    const { age, gender, height, weight, activity } = calorieData
    
    if (age && height && weight) {
      let bmr
      if (gender === 'male') {
        bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
      } else {
        bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)
      }
      
      const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        veryActive: 1.9
      }
      
      const tdee = Math.round(bmr * activityMultipliers[activity])
      
      setCalorieResult({
        maintenance: tdee,
        weightLoss: Math.round(tdee - 500),
        muscleGain: Math.round(tdee + 300)
      })
    }
  }

  return (
    <section id="tools" className="fitness-tools section">
      <div className="container">
        <div className="section-title">
          <h2>Fitness Tools</h2>
          <p>Calculate your BMI and daily calorie needs</p>
          <div className="accent-line"></div>
        </div>

        <div className="tools-grid">
          <div className="tool-card">
            <div className="tool-header">
              <span className="tool-icon">⚖️</span>
              <h3>BMI Calculator</h3>
              <p>Calculate your Body Mass Index</p>
            </div>
            
            <form onSubmit={calculateBMI} className="tool-form">
              <div className="form-group">
                <label>Height (cm)</label>
                <input
                  type="number"
                  placeholder="e.g., 175"
                  value={bmiData.height}
                  onChange={(e) => setBmiData({...bmiData, height: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  placeholder="e.g., 70"
                  value={bmiData.weight}
                  onChange={(e) => setBmiData({...bmiData, weight: e.target.value})}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">Calculate BMI</button>
            </form>

            {bmiResult && (
              <div className={`result-box result-${bmiResult.color}`}>
                <div className="result-value">{bmiResult.bmi}</div>
                <div className="result-label">Your BMI</div>
                <div className="result-category">{bmiResult.category}</div>
              </div>
            )}
          </div>

          <div className="tool-card">
            <div className="tool-header">
              <span className="tool-icon">🔥</span>
              <h3>Calorie Calculator</h3>
              <p>Find your daily calorie needs</p>
            </div>
            
            <form onSubmit={calculateCalories} className="tool-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    placeholder="e.g., 25"
                    value={calorieData.age}
                    onChange={(e) => setCalorieData({...calorieData, age: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Gender</label>
                  <select
                    value={calorieData.gender}
                    onChange={(e) => setCalorieData({...calorieData, gender: e.target.value})}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Height (cm)</label>
                  <input
                    type="number"
                    placeholder="e.g., 175"
                    value={calorieData.height}
                    onChange={(e) => setCalorieData({...calorieData, height: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Weight (kg)</label>
                  <input
                    type="number"
                    placeholder="e.g., 70"
                    value={calorieData.weight}
                    onChange={(e) => setCalorieData({...calorieData, weight: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Activity Level</label>
                <select
                  value={calorieData.activity}
                  onChange={(e) => setCalorieData({...calorieData, activity: e.target.value})}
                >
                  <option value="sedentary">Sedentary (little exercise)</option>
                  <option value="light">Light (1-3 days/week)</option>
                  <option value="moderate">Moderate (3-5 days/week)</option>
                  <option value="active">Active (6-7 days/week)</option>
                  <option value="veryActive">Very Active (intense daily)</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">Calculate Calories</button>
            </form>

            {calorieResult && (
              <div className="calorie-results">
                <div className="calorie-item maintenance">
                  <span className="calorie-value">{calorieResult.maintenance}</span>
                  <span className="calorie-label">Maintenance</span>
                </div>
                <div className="calorie-item loss">
                  <span className="calorie-value">{calorieResult.weightLoss}</span>
                  <span className="calorie-label">Weight Loss</span>
                </div>
                <div className="calorie-item gain">
                  <span className="calorie-value">{calorieResult.muscleGain}</span>
                  <span className="calorie-label">Muscle Gain</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FitnessTools
