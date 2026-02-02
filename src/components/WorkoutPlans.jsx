import { useState } from 'react'
import './WorkoutPlans.css'

function WorkoutPlans() {
  const [activeLevel, setActiveLevel] = useState('beginner')

  const workoutPlans = {
    beginner: {
      title: 'Beginner Plan',
      duration: '4 weeks',
      frequency: '3 days/week',
      description: 'Perfect for those new to fitness. Build foundation, learn proper form, and develop consistency.',
      schedule: [
        {
          day: 'Day 1',
          focus: 'Full Body',
          exercises: ['Bodyweight Squats 3x12', 'Push-ups 3x8', 'Dumbbell Rows 3x10', 'Plank 3x30sec', 'Lunges 3x10']
        },
        {
          day: 'Day 2',
          focus: 'Rest',
          exercises: ['Active recovery: Light walking or stretching']
        },
        {
          day: 'Day 3',
          focus: 'Upper Body',
          exercises: ['Dumbbell Press 3x10', 'Lat Pulldown 3x10', 'Shoulder Press 3x10', 'Bicep Curls 3x12', 'Tricep Dips 3x10']
        },
        {
          day: 'Day 4',
          focus: 'Rest',
          exercises: ['Active recovery: Yoga or stretching']
        },
        {
          day: 'Day 5',
          focus: 'Lower Body',
          exercises: ['Goblet Squats 3x12', 'Romanian Deadlifts 3x10', 'Leg Press 3x12', 'Calf Raises 3x15', 'Glute Bridges 3x12']
        }
      ]
    },
    intermediate: {
      title: 'Intermediate Plan',
      duration: '8 weeks',
      frequency: '4-5 days/week',
      description: 'For those with 6+ months experience. Increase intensity, add progressive overload, and target specific goals.',
      schedule: [
        {
          day: 'Day 1',
          focus: 'Chest & Triceps',
          exercises: ['Bench Press 4x8', 'Incline Dumbbell Press 4x10', 'Cable Flyes 3x12', 'Tricep Pushdowns 3x12', 'Skull Crushers 3x10']
        },
        {
          day: 'Day 2',
          focus: 'Back & Biceps',
          exercises: ['Deadlifts 4x6', 'Pull-ups 4x8', 'Barbell Rows 4x8', 'Face Pulls 3x15', 'Hammer Curls 3x12']
        },
        {
          day: 'Day 3',
          focus: 'Legs',
          exercises: ['Squats 4x8', 'Leg Press 4x10', 'Romanian Deadlifts 4x10', 'Leg Curls 3x12', 'Walking Lunges 3x12']
        },
        {
          day: 'Day 4',
          focus: 'Shoulders & Abs',
          exercises: ['Overhead Press 4x8', 'Lateral Raises 4x12', 'Rear Delt Flyes 3x12', 'Ab Wheel 3x10', 'Hanging Leg Raises 3x12']
        },
        {
          day: 'Day 5',
          focus: 'Full Body HIIT',
          exercises: ['Burpees 4x10', 'Kettlebell Swings 4x15', 'Box Jumps 4x10', 'Battle Ropes 4x30sec', 'Mountain Climbers 4x20']
        }
      ]
    },
    advanced: {
      title: 'Advanced Plan',
      duration: '12 weeks',
      frequency: '5-6 days/week',
      description: 'For experienced athletes. Maximize gains with periodization, advanced techniques, and high volume training.',
      schedule: [
        {
          day: 'Day 1',
          focus: 'Push (Heavy)',
          exercises: ['Bench Press 5x5', 'Overhead Press 4x6', 'Weighted Dips 4x8', 'Incline DB Press 4x8', 'Cable Crossovers 3x12']
        },
        {
          day: 'Day 2',
          focus: 'Pull (Heavy)',
          exercises: ['Deadlifts 5x5', 'Weighted Pull-ups 4x6', 'Barbell Rows 4x6', 'T-Bar Rows 4x8', 'Preacher Curls 3x10']
        },
        {
          day: 'Day 3',
          focus: 'Legs (Heavy)',
          exercises: ['Back Squats 5x5', 'Front Squats 4x6', 'Bulgarian Split Squats 4x8', 'Leg Curls 4x10', 'Standing Calf Raises 5x12']
        },
        {
          day: 'Day 4',
          focus: 'Push (Volume)',
          exercises: ['Incline Bench 4x10', 'DB Shoulder Press 4x10', 'Chest Flyes 4x12', 'Lateral Raises 4x15', 'Tricep Rope 4x12']
        },
        {
          day: 'Day 5',
          focus: 'Pull (Volume)',
          exercises: ['Pull-ups 4x10', 'Cable Rows 4x12', 'Lat Pulldowns 4x12', 'Face Pulls 4x15', 'EZ Bar Curls 4x12']
        },
        {
          day: 'Day 6',
          focus: 'Legs (Volume) + Core',
          exercises: ['Leg Press 4x12', 'Hack Squats 4x10', 'Romanian DL 4x12', 'Hip Thrusts 4x12', 'Plank Variations 4x45sec']
        }
      ]
    }
  }

  const currentPlan = workoutPlans[activeLevel]

  return (
    <section id="workout" className="workout-plans section">
      <div className="container">
        <div className="section-title">
          <h2>Workout Plans</h2>
          <p>Structured training programs for every fitness level</p>
          <div className="accent-line"></div>
        </div>

        <div className="level-tabs">
          <button 
            className={`level-tab ${activeLevel === 'beginner' ? 'active' : ''}`}
            onClick={() => setActiveLevel('beginner')}
          >
            <span className="level-icon">🌱</span>
            Beginner
          </button>
          <button 
            className={`level-tab ${activeLevel === 'intermediate' ? 'active' : ''}`}
            onClick={() => setActiveLevel('intermediate')}
          >
            <span className="level-icon">⚡</span>
            Intermediate
          </button>
          <button 
            className={`level-tab ${activeLevel === 'advanced' ? 'active' : ''}`}
            onClick={() => setActiveLevel('advanced')}
          >
            <span className="level-icon">🔥</span>
            Advanced
          </button>
        </div>

        <div className="workout-content">
          <div className="workout-header">
            <h3>{currentPlan.title}</h3>
            <div className="workout-meta">
              <span className="meta-item">📅 {currentPlan.duration}</span>
              <span className="meta-item">🏋️ {currentPlan.frequency}</span>
            </div>
            <p className="workout-desc">{currentPlan.description}</p>
          </div>

          <div className="schedule-grid">
            {currentPlan.schedule.map((day, index) => (
              <div key={index} className={`schedule-card ${day.focus === 'Rest' ? 'rest-day' : ''}`}>
                <div className="schedule-header">
                  <span className="schedule-day">{day.day}</span>
                  <span className="schedule-focus">{day.focus}</span>
                </div>
                <ul className="exercise-list">
                  {day.exercises.map((exercise, idx) => (
                    <li key={idx}>{exercise}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="workout-cta">
            <a href="#contact" className="btn btn-green">Get Personalized Workout Plan</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkoutPlans
