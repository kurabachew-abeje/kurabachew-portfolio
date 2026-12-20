import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import { projects } from '../data/projects.js'
import ProjectPreview from './ProjectPreview.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Projects() {
  return (
    <section id="projects" className="section-block page-width" aria-labelledby="projects-title">
      <Reveal><SectionHeading eyebrow="Selected work" title="Projects with a purpose." titleId="projects-title" note="Independent work that helps me practice building complete applications." /></Reveal>
      <div className="projects-list">
        {projects.map((project, index) => (
          <Reveal key={project.id} className="project-card" delay={index * 0.07}>
            <div className="project-visual"><span className="project-number">{project.number} / PROJECT</span><ProjectPreview type={project.preview} /><span className="project-visual-caption">INTERFACE STUDY <span>—</span> NOT A LIVE SCREENSHOT</span></div>
            <div className="project-content">
              <div className="project-title-row"><span className="project-kind">{project.kind}</span><span className="project-date">{project.completed}</span></div>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-highlights">{project.highlights.map((feature) => <li key={feature}><Check size={14} aria-hidden="true" />{feature}</li>)}</ul>
              <div className="project-tech">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <div className="project-links"><a className="project-link" href={project.href} target="_blank" rel="noreferrer">View source <ArrowUpRight size={16} aria-hidden="true" /></a><span className="no-demo"><ExternalLink size={13} aria-hidden="true" /> No live demo</span></div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
