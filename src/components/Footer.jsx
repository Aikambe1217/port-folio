import { ArrowUp } from 'lucide-react'
import { navItems, profile } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-mark" aria-hidden="true">AIKAMBE</p>
        <div className="footer-row">
          <nav aria-label="Footer">
            {navItems.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div className="footer-social">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <div className="footer-row footer-end">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <button type="button" className="link" onClick={() => window.scrollTo({ top: 0 })}>
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
