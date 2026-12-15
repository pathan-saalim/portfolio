import { Compass, Languages, MapPin, Rocket, Sparkle } from 'lucide-react'
import { Reveal, SectionHeading, TiltCard } from './ui'
import { profile, stats } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-grid">
          <div className="about-copy">
            <SectionHeading
              eyebrow="About me"
              title="A developer who"
              highlight="ships and keeps learning."
            />

            <Reveal delay={0.1}>
              <p className="lead">{profile.objective}</p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="muted">{profile.objectiveSecondary}</p>
            </Reveal>

            <div className="fact-grid">
              <Reveal delay={0.2} className="fact">
                <span className="fact-icon fact-icon--violet">
                  <MapPin size={17} />
                </span>
                <div>
                  <span className="fact-label">Based in</span>
                  <span className="fact-value">{profile.location}</span>
                </div>
              </Reveal>
              <Reveal delay={0.26} className="fact">
                <span className="fact-icon fact-icon--cyan">
                  <Languages size={17} />
                </span>
                <div>
                  <span className="fact-label">Languages</span>
                  <span className="fact-value">{profile.languages.join(' · ')}</span>
                </div>
              </Reveal>
              <Reveal delay={0.32} className="fact">
                <span className="fact-icon fact-icon--pink">
                  <Rocket size={17} />
                </span>
                <div>
                  <span className="fact-label">Looking for</span>
                  <span className="fact-value">Entry-level IT role</span>
                </div>
              </Reveal>
              <Reveal delay={0.38} className="fact">
                <span className="fact-icon fact-icon--amber">
                  <Compass size={17} />
                </span>
                <div>
                  <span className="fact-label">Focus</span>
                  <span className="fact-value">Python · Flask · MySQL</span>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="about-side">
            <div className="stat-grid">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={0.08 * i}>
                  <TiltCard className="stat-card" strength={11}>
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                    <span className="stat-hint">{stat.hint}</span>
                  </TiltCard>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.24}>
              <TiltCard className="strength-card" strength={7}>
                <div className="strength-head">
                  <Sparkle size={16} />
                  <span>Professional strengths</span>
                </div>
                <div className="strength-chips">
                  {profile.strengths.map((s) => (
                    <span key={s} className="pill">
                      {s}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
