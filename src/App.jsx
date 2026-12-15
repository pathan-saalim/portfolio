import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Work from './components/Work'
import PhotoStrip from './components/PhotoStrip'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Aurora } from './components/ui'

function CursorGlow() {
  const [pos, setPos] = useState({ x: -400, y: -400 })
  const [fine, setFine] = useState(false)

  useEffect(() => {
    setFine(window.matchMedia('(pointer: fine)').matches)
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  if (!fine) return null
  return (
    <div
      className="cursor-glow"
      aria-hidden="true"
      style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
    />
  )
}

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 120)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className={`app ${ready ? 'app--ready' : ''}`}>
      <Aurora />
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <PhotoStrip />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
