import { Braces, Database, Smartphone, Wrench } from 'lucide-react'
import { skillGroups } from '../data/skills.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const icons = [Braces, Braces, Braces, Database, Smartphone, Wrench]

export default function Skills() {
  return (
    <section id="skills" className="section-block section-tinted" aria-labelledby="skills-title">
      <div className="page-width">
        <Reveal><SectionHeading eyebrow="Tools I work with" title="Technical skills" titleId="skills-title" note="A practical toolkit that keeps growing through projects and study." /></Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[index]
            return (
              <Reveal key={group.title} className="skill-card" delay={index * 0.045}>
                <div className="skill-card-head"><span className="skill-icon"><Icon size={18} aria-hidden="true" /></span><span className="skill-level">{group.level}</span></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
