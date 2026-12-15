import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { Reveal, SectionHeading, TiltCard } from './ui'
import { profile } from '../data/profile'

function LinkedinIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.4 8.65 21 11 21 14.1V21h-4v-6.1c0-1.46-.03-3.34-2.03-3.34-2.03 0-2.34 1.59-2.34 3.23V21H9z" />
    </svg>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(
      `Hi Saalem,\n\n${form.message}\n\n— ${form.name}\n${form.email}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-shell">
          <div className="contact-glow" aria-hidden="true" />

          <div className="contact-grid">
            <div className="contact-copy">
              <SectionHeading
                eyebrow="Contact"
                title="Let's build something"
                highlight="together."
                description="I'm actively looking for an entry-level Python full stack role or internship. If you have an opening, a project, or just good advice — my inbox is open."
              />

              <div className="contact-actions">
                <a className="btn btn--primary btn--lg" href={`mailto:${profile.email}`}>
                  <Mail size={17} /> Email me
                </a>
                <a
                  className="btn btn--glass btn--lg"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <LinkedinIcon /> LinkedIn <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="contact-list">
                <TiltCard className="contact-row" strength={5}>
                  <span className="contact-row-icon contact-row-icon--violet">
                    <Mail size={16} />
                  </span>
                  <div className="contact-row-body">
                    <span className="contact-row-label">Email</span>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </div>
                  <button className="copy-btn" onClick={copyEmail} aria-label="Copy email address">
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </TiltCard>

                <TiltCard className="contact-row" strength={5}>
                  <span className="contact-row-icon contact-row-icon--cyan">
                    <Phone size={16} />
                  </span>
                  <div className="contact-row-body">
                    <span className="contact-row-label">Phone</span>
                    <a href={`tel:${profile.phoneIntl}`}>{profile.phone}</a>
                  </div>
                  <a
                    className="copy-btn"
                    href={`https://wa.me/${profile.whatsapp}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Chat on WhatsApp"
                  >
                    <ArrowUpRight size={15} />
                  </a>
                </TiltCard>

                <TiltCard className="contact-row" strength={5}>
                  <span className="contact-row-icon contact-row-icon--pink">
                    <LinkedinIcon />
                  </span>
                  <div className="contact-row-body">
                    <span className="contact-row-label">LinkedIn</span>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
                      {profile.linkedinLabel}
                    </a>
                  </div>
                  <a
                    className="copy-btn"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Open LinkedIn profile"
                  >
                    <ArrowUpRight size={15} />
                  </a>
                </TiltCard>

                <TiltCard className="contact-row" strength={5}>
                  <span className="contact-row-icon contact-row-icon--amber">
                    <MapPin size={16} />
                  </span>
                  <div className="contact-row-body">
                    <span className="contact-row-label">Location</span>
                    <span>{profile.location}, India</span>
                  </div>
                </TiltCard>
              </div>
            </div>

            <Reveal delay={0.12} className="form-wrap">
              <form className="contact-form" onSubmit={submit}>
                <h3 className="form-title">Send a message</h3>
                <p className="form-sub">This opens your mail app with everything filled in.</p>

                <label className="field">
                  <span>Your name</span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Recruiter / friend"
                    required
                  />
                </label>

                <label className="field">
                  <span>Your email</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@company.com"
                    required
                  />
                </label>

                <label className="field">
                  <span>Message</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    rows={4}
                    placeholder="We'd love to talk about an opening…"
                    required
                  />
                </label>

                <button className="btn btn--primary btn--block" type="submit">
                  {sent ? (
                    <>
                      Opening mail app <Check size={16} />
                    </>
                  ) : (
                    <>
                      Send message <Send size={16} />
                    </>
                  )}
                </button>
                <p className="form-note">Or just call — I answer.</p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
