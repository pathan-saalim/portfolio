import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import HeroCanvas from './HeroCanvas'
import { profile } from '../data/profile'

const ROLES = [
  'Python Full Stack Developer',
  'BCA Graduate · Class of 2026',
  'Flask & MySQL Builder',
  'Quick Learner, Faster Shipper',
]

function useTypewriter(words, { type = 62, erase = 34, hold = 1500 } = {}) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState('typing')

  useEffect(() => {
    const word = words[index % words.length]
    let timeout

    if (phase === 'typing') {
      if (text.length < word.length) {
        timeout = setTimeout(() => setText(word.slice(0, text.length + 1)), type)
      } else {
        timeout = setTimeout(() => setPhase('erasing'), hold)
      }
    } else if (phase === 'erasing') {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(word.slice(0, text.length - 1)), erase)
      } else {
        setPhase('typing')
        setIndex((i) => i + 1)
      }
    }
    return () => clearTimeout(timeout)
  }, [text, phase, index, words, type, erase, hold])

  return text
}

function ProfileCard() {
  const [photoOk, setPhotoOk] = useState(true)
  const retried = useRef(false)
  const [src, setSrc] = useState(profile.photo)

  return (
    <motion.div
      className="profile-wrap"
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="profile-orbit" aria-hidden="true">
        <span className="orbit-dot orbit-dot--a" />
        <span className="orbit-dot orbit-dot--b" />
      </div>

      <div className="profile-card">
        <div className="profile-frame">
          {photoOk ? (
            <img
              src={src}
              alt={`${profile.fullName} — ${profile.role}`}
              className="profile-photo"
              width="840"
              height="1050"
              fetchPriority="high"
              onError={() => {
                // one retry with a cache-buster, then fall back to the monogram
                if (!retried.current) {
                  retried.current = true
                  setSrc(`${profile.photo}?retry=${Date.now()}`)
                } else {
                  setPhotoOk(false)
                }
              }}
            />
          ) : (
            <div className="profile-monogram" role="img" aria-label={`${profile.fullName} monogram`}>
              <span className="monogram-glow" />
              <span className="monogram-initials">SP</span>
              <span className="monogram-caption">BCA GRADUATE · 2026</span>
            </div>
          )}
          <span className="profile-shine" aria-hidden="true" />
        </div>

        <div className="profile-meta">
          <div>
            <p className="profile-name">{profile.displayName}</p>
            <p className="profile-role">{profile.role}</p>
          </div>
          <span className="status-pill">
            <span className="status-dot" /> Open to work
          </span>
        </div>
      </div>

      <span className="float-chip float-chip--py">Python</span>
      <span className="float-chip float-chip--flask">Flask</span>
      <span className="float-chip float-chip--sql">MySQL</span>
      <span className="float-chip float-chip--js">JavaScript</span>
    </motion.div>
  )
}

export default function Hero() {
  const typed = useTypewriter(ROLES)

  return (
    <section id="home" className="hero">
      <HeroCanvas />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.span
            className="eyebrow eyebrow--hero"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles size={14} /> Fresher · Open to entry-level roles
          </motion.span>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Saalem <span className="grad-text">Pathan</span>
          </motion.h1>

          <motion.p
            className="hero-role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="hero-role-text">{typed}</span>
            <span className="caret" aria-hidden="true" />
          </motion.p>

          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            I design and build full stack web applications with <strong>Python, Flask and MySQL</strong> —
            from database schema to the last pixel of the interface.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <a className="btn btn--primary" href="#work">
              Explore my work <ArrowDown size={16} />
            </a>
            <a className="btn btn--glass" href={profile.resume} download="Pathan_Saalem_Ibrahim_Resume.pdf">
              <Download size={16} /> Download résumé
            </a>
          </motion.div>

          <motion.div
            className="hero-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
          >
            <a className="meta-link" href={profile.linkedin} target="_blank" rel="noreferrer noopener">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.4 8.65 21 11 21 14.1V21h-4v-6.1c0-1.46-.03-3.34-2.03-3.34-2.03 0-2.34 1.59-2.34 3.23V21H9z" />
              </svg>
              LinkedIn
            </a>
            <a className="meta-link" href={`mailto:${profile.email}`}>
              <Mail size={15} /> {profile.email}
            </a>
            <a className="meta-link" href={`tel:${profile.phoneIntl}`}>
              <Phone size={15} /> {profile.phone}
            </a>
            <span className="meta-link meta-link--static">
              <MapPin size={15} /> {profile.location}
            </span>
          </motion.div>
        </div>

        <div className="hero-visual">
          <ProfileCard />
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span>scroll</span>
        <span className="hero-scroll-line" />
      </div>
    </section>
  )
}
