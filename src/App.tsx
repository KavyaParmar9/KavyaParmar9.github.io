import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Showcase from './components/Showcase'
import Projects from './components/Projects'
import Gallery from './components/Gallery'
import { About, Achievements, Contact, Experience, Footer, Skills } from './components/Sections'

export default function App() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Showcase />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
