import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 26, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] || motion.div
  if (reduce) return <div className={className}>{children}</div>
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  )
}

export function TiltCard({ children, className = '', strength = 9, glare = true }) {
  const ref = useRef(null)

  const move = (e) => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-py * strength).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(px * strength).toFixed(2)}deg`)
    el.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--lift', '1')
  }

  const leave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--lift', '0')
  }

  return (
    <div
      ref={ref}
      className={`tilt ${glare ? 'tilt--glare' : ''} ${className}`}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      {children}
    </div>
  )
}

export function SectionHeading({ eyebrow, title, highlight, description, align = 'left' }) {
  return (
    <div className={`section-head section-head--${align}`}>
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2 className="section-title">
          {title} {highlight && <span className="grad-text">{highlight}</span>}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.12}>
          <p className="section-desc">{description}</p>
        </Reveal>
      )}
    </div>
  )
}

export function Aurora() {
  return (
    <div className="aurora" aria-hidden="true">
      <span className="aurora-blob aurora-blob--1" />
      <span className="aurora-blob aurora-blob--2" />
      <span className="aurora-blob aurora-blob--3" />
      <span className="aurora-grid" />
      <span className="aurora-noise" />
    </div>
  )
}

export function Chip({ children, tone = 'violet' }) {
  return <span className={`chip chip--${tone}`}>{children}</span>
}
