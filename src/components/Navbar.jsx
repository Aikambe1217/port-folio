import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import CvButton from './CvButton.jsx'
import { navItems } from '../data/content.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  // Highlight the section currently being read.
  useEffect(() => {
    const onScroll = () => {
      let current = 'home'
      navItems.forEach(([id]) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = id
      })
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      if (atEnd && document.getElementById('contact')) current = 'contact'
      if (window.location.hash.startsWith('#/projects/')) current = 'projects'
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 1000px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  // Close the mobile menu when a link inside it is followed.
  function closeOnLink(e) {
    if (e.target.closest('a')) setOpen(false)
  }

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}>AIKAMBE<span aria-hidden="true" /></a>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-menu" className={open ? 'nav-menu is-open' : 'nav-menu'} aria-label="Main" onClick={closeOnLink}>
          <ul>
            {navItems.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
              </li>
            ))}
          </ul>
          <CvButton className="btn btn-small" />
        </nav>
      </div>
    </header>
  )
}
