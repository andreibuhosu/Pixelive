import { motion, useScroll, useSpring } from 'framer-motion'
import SmoothScroll from './components/SmoothScroll'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Process from './components/Process'
import Pricing from './components/Pricing'
import Team from './components/Team'
import Work from './components/Work'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // top scroll-progress bar
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <SmoothScroll>
      <Background />

      {/* scroll progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-[linear-gradient(100deg,#22d3ee,#4f7cff,#8b5cf6,#d946ef)]"
      />

      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <Services />
        <Process />
        <Pricing />
        <Team />
        <Work />
        <Contact />
      </main>

      <Footer />
    </SmoothScroll>
  )
}
