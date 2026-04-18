import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Background from './components/Background'
import Mascot from './components/Mascot'

function App() {
  return (
    <div className="min-h-screen bg-dark-900 text-white overflow-x-hidden font-body">
      <Background />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <Mascot />
    </div>
  )
}

export default App
