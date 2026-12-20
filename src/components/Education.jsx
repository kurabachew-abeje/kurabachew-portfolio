import { GraduationCap, MapPin } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Education() {
  return (
    <section id="education" className="section-block section-tinted" aria-labelledby="education-title">
      <div className="page-width">
        <Reveal><SectionHeading eyebrow="Learning & growth" title="Education" titleId="education-title" note="The academic foundation behind my work." /></Reveal>
        <Reveal className="education-card">
          <div className="education-marker"><GraduationCap size={22} aria-hidden="true" /></div>
          <div className="education-main"><span className="eyebrow">2024 — 2028 · EXPECTED</span><h3>Debre Markos University</h3><p>Bachelor of Science in Software Engineering</p><span className="education-location"><MapPin size={14} aria-hidden="true" /> Debre Markos, Ethiopia</span></div>
          <div className="education-stats"><span className="stat-value">Year 4</span><span className="stat-label">Current level</span><span className="stat-rule" /><span className="stat-value">3.40</span><span className="stat-label">CGPA</span></div>
        </Reveal>
      </div>
    </section>
  )
}
