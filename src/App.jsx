import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import WebShowcase from './sections/WebShowcase'
import ShortForm from './sections/ShortForm'
import Animation from './sections/Animation'
import ProductAds from './sections/ProductAds'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

// One continuous page. Section order = order below.
export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <WebShowcase />
        <ShortForm />
        <Animation />
        <ProductAds />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
