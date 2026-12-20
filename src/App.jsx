import { useCallback, useEffect, useMemo, useState } from 'react'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Education from './components/Education.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import { useActiveSection } from './hooks/useActiveSection.js'

const sectionIds = ['home', 'about', 'skills', 'projects', 'education', 'contact']

function readSavedTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme')
    return saved === 'light' || saved === 'dark' ? saved : 'dark'
  } catch {
    return 'dark'
  }
}

export default function App() {
  const [theme, setTheme] = useState(readSavedTheme)
  const [cvNotice, setCvNotice] = useState('')
  const activeSection = useActiveSection(sectionIds)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.content = theme === 'dark' ? '#111713' : '#f7f8f3'
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Theme still works when storage is unavailable. */ }
  }, [theme])

  const toggleTheme = useCallback(() => setTheme((current) => current === 'dark' ? 'light' : 'dark'), [])
const requestCv = useCallback(() => {
  const link = document.createElement('a')
  link.href = '/files/Kurabachew_Abeje_CV.pdf'
  link.download = 'Kurabachew_Abeje_CV.pdf'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}, [])
  const navProps = useMemo(() => ({ theme, onThemeToggle: toggleTheme, activeSection }), [theme, toggleTheme, activeSection])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar {...navProps} />
      <main id="main-content">
        <Hero onCvRequest={requestCv} />
        {cvNotice && <div className="cv-notice page-width" role="status" aria-live="polite">{cvNotice}<button type="button" onClick={() => setCvNotice('')} aria-label="Dismiss CV notice">×</button></div>}
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
