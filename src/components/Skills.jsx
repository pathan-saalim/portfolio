import { Database, LayoutTemplate, Server, Wand2, Code2, CircleCheck } from 'lucide-react'
import { Reveal, SectionHeading, TiltCard } from './ui'
import { marqueeSkills, skillGroups } from '../data/profile'

const ICONS = {
  server: Server,
  database: Database,
  layout: LayoutTemplate,
  wand: Wand2,
}

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeading
          eyebrow="Technical skills"
          title="The stack I"
          highlight="build with."
          description="Everything I use to take an idea from an empty folder to a working application — backend logic, data, and the interface on top."
          align="center"
        />

        <div className="skill-grid">
          {skillGroups.map((group, i) => {
            const Icon = ICONS[group.icon] || Code2
            return (
              <Reveal key={group.key} delay={0.07 * i}>
                <TiltCard className={`skill-card accent-${group.accent}`} strength={10}>
                  <div className="skill-top">
                    <span className={`skill-icon accent-${group.accent}`}>
                      <Icon size={20} />
                    </span>
                    <span className="skill-index">0{i + 1}</span>
                  </div>
                  <h3 className="skill-title">{group.title}</h3>
                  <p className="skill-blurb">{group.blurb}</p>
                  <ul className="skill-list">
                    {group.skills.map((s) => (
                      <li key={s.name}>
                        <span className="skill-name">
                          <CircleCheck size={13} /> {s.name}
                        </span>
                        <span className="skill-level">{s.level}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeSkills, ...marqueeSkills].map((s, i) => (
            <span className="marquee-item" key={`${s}-${i}`}>
              {s}
              <span className="marquee-star">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
