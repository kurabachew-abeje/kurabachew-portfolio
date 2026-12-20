import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['education', 'Education'], ['contact', 'Contact'],
]

export default function Navbar({ theme, onThemeToggle, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const navigateFromMobileMenu = (event, id) => {
    event.preventDefault()
    closeMenu()

    if (window.location.hash !== `#${id}`) window.location.hash = id
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    })
  }

  return (
    <header className="site-header">
      <div className="nav-shell page-width">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Kurabachew Abeje, home">
          <span className="wordmark-mark">K</span>
          <span>Kurabachew<span className="wordmark-period">.</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? 'nav-link active' : 'nav-link'} aria-current={activeSection === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={(event) => navigateFromMobileMenu(event, id)} className={activeSection === id ? 'mobile-nav-link active' : 'mobile-nav-link'} aria-current={activeSection === id ? 'location' : undefined}>
                {label}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
