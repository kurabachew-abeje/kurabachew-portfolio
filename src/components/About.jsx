import { Code2, Lightbulb, Smartphone, UsersRound } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const highlights = [
  { icon: Code2, label: 'Software Engineering Student', detail: 'Debre Markos University' },
  { icon: Lightbulb, label: 'Independent Project Developer', detail: 'Learning through hands-on work' },
  { icon: Smartphone, label: 'Android and Web Development', detail: 'Building across platforms' },
  { icon: UsersRound, label: 'Interested in Internships', detail: 'Ready to learn with a team' },
]

export default function About() {
  return (
    <section id="about" className="section-block page-width" aria-labelledby="about-title">
      <Reveal><SectionHeading eyebrow="A little about me" title="Curious by nature." titleId="about-title" note="Building a stronger foundation, one project at a time." /></Reveal>
      <div className="about-grid">
        <Reveal className="about-copy">
          <span className="about-mark" aria-hidden="true">“</span>
          <p className="about-lead">I’m a fourth-year Software Engineering student at Debre Markos University with a strong interest in full-stack development and useful software applications.</p>
          <p>Through independent projects, I’ve gained practical experience developing Android and web applications, working with databases, implementing application features, and deploying backend services.</p>
          <p>I’m continuously improving my development skills and looking for opportunities to learn from experienced developers, contribute to real-world projects, and grow as a software engineer.</p>
        </Reveal>
        <div className="highlight-grid">
          {highlights.map(({ icon: Icon, label, detail }, index) => (
            <Reveal key={label} className="highlight-card" delay={index * 0.055}>
              <span className="highlight-icon"><Icon size={18} aria-hidden="true" /></span>
              <span className="highlight-label">{label}</span>
              <span className="highlight-detail">{detail}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
