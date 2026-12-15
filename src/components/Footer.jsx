import { ArrowUp, Download } from 'lucide-react'
import { navLinks, profile } from '../data/profile'

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark brand-mark--lg">
            <span>SP</span>
          </span>
          <div>
            <p className="footer-name">{profile.fullName}</p>
            <p className="footer-role">{profile.role} · {profile.location}</p>
          </div>
        </div>

        <nav className="footer-links" aria-label="Footer">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`}>
              {l.label}
            </a>
          ))}
          <a href={profile.resume} download="Pathan_Saalem_Ibrahim_Resume.pdf">
            <Download size={13} /> Résumé
          </a>
        </nav>

        <button className="to-top" onClick={toTop} aria-label="Back to top">
          <ArrowUp size={17} />
        </button>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {profile.displayName}. Built with React, Three.js & a lot of curiosity.</p>
        <p className="footer-made">
          <span className="status-dot" /> Available for opportunities
        </p>
      </div>
    </footer>
  )
}
