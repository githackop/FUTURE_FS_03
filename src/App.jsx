import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import Trainers from './components/Trainers'
import DietPlans from './components/DietPlans'
import WorkoutPlans from './components/WorkoutPlans'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Membership from './components/Membership'
import FitnessTools from './components/FitnessTools'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import './styles/App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <Programs />
        <Trainers />
        <DietPlans />
        <WorkoutPlans />
        <Gallery />
        <Testimonials />
        <Membership />
        <FitnessTools />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default App
