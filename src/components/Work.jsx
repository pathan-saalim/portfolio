import { ArrowUpRight, BookOpen, Gauge, GraduationCap, Layers, Users } from 'lucide-react'
import { Reveal, SectionHeading, TiltCard } from './ui'
import { project } from '../data/profile'

function BrowserMock() {
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock-bar">
        <span className="mock-dot mock-dot--r" />
        <span className="mock-dot mock-dot--y" />
        <span className="mock-dot mock-dot--g" />
        <span className="mock-url">learnhub.app / dashboard</span>
      </div>

      <div className="mock-body">
        <aside className="mock-side">
          <span className="mock-logo">
            <BookOpen size={13} /> LearnHub
          </span>
          <span className="mock-nav is-active">
            <Gauge size={12} /> Dashboard
          </span>
          <span className="mock-nav">
            <Layers size={12} /> Courses
          </span>
          <span className="mock-nav">
            <Users size={12} /> Students
          </span>
          <span className="mock-nav">
            <GraduationCap size={12} /> Reports
          </span>
          <span className="mock-avatar" />
        </aside>

        <div className="mock-main">
          <div className="mock-head">
            <div>
              <span className="mock-h1">Welcome back 👋</span>
              <span className="mock-sub">3 courses in progress</span>
            </div>
            <span className="mock-btn">+ New course</span>
          </div>

          <div className="mock-stats">
            <div className="mock-stat mock-stat--violet">
              <span className="mock-stat-num">24</span>
              <span className="mock-stat-lbl">Students</span>
            </div>
            <div className="mock-stat mock-stat--cyan">
              <span className="mock-stat-num">08</span>
              <span className="mock-stat-lbl">Courses</span>
            </div>
            <div className="mock-stat mock-stat--pink">
              <span className="mock-stat-num">96%</span>
              <span className="mock-stat-lbl">Completion</span>
            </div>
          </div>

          <div className="mock-cards">
            <div className="mock-course">
              <span className="mock-thumb mock-thumb--1" />
              <div className="mock-lines">
                <span className="l1" />
                <span className="l2" />
              </div>
              <span className="mock-progress">
                <i style={{ width: '72%' }} />
              </span>
            </div>
            <div className="mock-course">
              <span className="mock-thumb mock-thumb--2" />
              <div className="mock-lines">
                <span className="l1" />
                <span className="l2" />
              </div>
              <span className="mock-progress">
                <i style={{ width: '48%' }} />
              </span>
            </div>
            <div className="mock-course">
              <span className="mock-thumb mock-thumb--3" />
              <div className="mock-lines">
                <span className="l1" />
                <span className="l2" />
              </div>
              <span className="mock-progress">
                <i style={{ width: '88%' }} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Work() {
  return (
    <section id="work" className="section work">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects, built"
          highlight="end to end."
          description="One project, taken seriously — a complete learning platform with authentication-ready structure, database models, and a dashboard people actually enjoy clicking."
        />

        <Reveal delay={0.08}>
          <TiltCard className="project-card" strength={5}>
            <div className="project-visual">
              <div className="project-glow" />
              <BrowserMock />
              <div className="project-badge">
                <span className="status-dot" />
                {project.type} · {project.year}
              </div>
            </div>

            <div className="project-content">
              <div className="project-title-row">
                <h3>
                  {project.name} <span className="project-dash">—</span>{' '}
                  <span className="grad-text">{project.subtitle}</span>
                </h3>
              </div>
              <p className="project-summary">{project.summary}</p>

              <ul className="project-list">
                {project.highlights.map((h) => (
                  <li key={h}>
                    <span className="tick">
                      <ArrowUpRight size={12} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="project-stack">
                {project.stack.map((s) => (
                  <span className="tech" key={s}>
                    {s}
                  </span>
                ))}
              </div>

              <div className="project-flow">
                {project.flow.map((step, i) => (
                  <span className="flow-step" key={step}>
                    {step}
                    {i < project.flow.length - 1 && <i className="flow-arrow">→</i>}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>
        </Reveal>

        <div className="work-footnote">
          <Reveal delay={0.1}>
            <p>
              <span className="dot-sep" /> More projects are on the way as I keep building — this page
              grows with me.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
