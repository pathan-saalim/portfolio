import { Award, BadgeCheck, CalendarDays, GraduationCap, MapPin } from 'lucide-react'
import { Reveal, SectionHeading, TiltCard } from './ui'
import { certification, education } from '../data/profile'

export default function Journey() {
  return (
    <section id="journey" className="section journey">
      <div className="container">
        <SectionHeading
          eyebrow="Education & growth"
          title="The path so"
          highlight="far."
          description="A steady climb — from school marks to a computer applications degree and a full stack certification, with plenty of late-night debugging in between."
        />

        <div className="journey-grid">
          <div className="timeline">
            {education.map((item, i) => (
              <Reveal key={item.degree} delay={0.08 * i}>
                <div className={`timeline-item accent-${item.accent}`}>
                  <span className="timeline-node">
                    <GraduationCap size={15} />
                  </span>
                  <TiltCard className="timeline-card" strength={6}>
                    <div className="timeline-top">
                      <span className={`edu-year accent-${item.accent}`}>{item.year}</span>
                      <span className="edu-score">{item.score}</span>
                    </div>
                    <h3 className="timeline-title">{item.degree}</h3>
                    <p className="timeline-school">
                      <MapPin size={13} /> {item.school}
                    </p>
                    <p className="timeline-detail">{item.detail}</p>
                  </TiltCard>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="journey-side">
            <Reveal delay={0.12}>
              <TiltCard className="cert-card" strength={7}>
                <span className="cert-icon">
                  <Award size={22} />
                </span>
                <span className="cert-badge">
                  <BadgeCheck size={13} /> Certified
                </span>
                <h3>{certification.title}</h3>
                <p>{certification.detail}</p>
                <ul className="cert-list">
                  {certification.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>

            <Reveal delay={0.2}>
              <TiltCard className="availability-card" strength={6}>
                <div className="availability-head">
                  <span className="status-dot" />
                  <span>Availability</span>
                </div>
                <h3>Ready for my first role</h3>
                <p>
                  Fresher, available immediately for entry-level Python / full stack developer roles and
                  internships anywhere in India.
                </p>
                <span className="availability-foot">
                  <CalendarDays size={14} /> Class of 2026 · Immediate joiner
                </span>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
