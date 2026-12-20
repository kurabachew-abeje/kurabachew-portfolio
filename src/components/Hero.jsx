import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Github, Linkedin, MapPin, MoveUpRight } from 'lucide-react'
import { useState } from 'react'

function ProfileVisual() {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className="profile-visual" aria-label="Profile photo area">
      {!imageFailed && (
        <img
          className="profile-photo"
          src="/images/profile.jpg"
          alt="Kurabachew Abeje"
          onError={() => setImageFailed(true)}
        />
      )}
      {imageFailed && (
        <div className="profile-placeholder" role="img" aria-label="Profile photo placeholder. Add your photo at public/images/profile.jpg.">
          <div className="placeholder-orbit orbit-one" />
          <div className="placeholder-orbit orbit-two" />
          <div className="placeholder-initials">KA</div>
          <div className="placeholder-caption"><span className="placeholder-dot" /> Photo placeholder</div>
        </div>
      )}
      <div className="visual-index"><span>DMU</span><span>·</span><span>2028</span></div>
    </div>
  )
}

export default function Hero({ onCvRequest }) {
  const reduceMotion = useReducedMotion()

  return (
    <section id="home" className="hero-section page-width" aria-labelledby="hero-title">
      <div className="hero-copy">
        <motion.div
          className="availability-pill"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="availability-dot" /> Open to internship opportunities
        </motion.div>

        <motion.p className="hero-kicker" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.08 }}>
          Software Engineering Student <span>/</span> Aspiring Full-Stack Developer
        </motion.p>
        <motion.h1 id="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.65 }}>
          Kurabachew<br /><span>Abeje</span><span className="hero-period">.</span>
        </motion.h1>
        <motion.p className="hero-intro" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
          I’m a fourth-year Software Engineering student passionate about building practical web and mobile applications. I enjoy turning ideas into working software and growing my skills across frontend, backend, and database development.
        </motion.p>

        <motion.div className="hero-meta" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.28 }}>
          <span><MapPin size={15} aria-hidden="true" /> Debre Markos, Ethiopia</span>
          <span className="meta-divider" aria-hidden="true" />
          <span>Debre Markos University</span>
        </motion.div>

        <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}>
          <a className="button button-primary" href="#projects">View my projects <ArrowRight size={17} aria-hidden="true" /></a>
          <button className="button button-outline" type="button" onClick={onCvRequest}>Download CV <ArrowDown size={16} aria-hidden="true" /></button>
        </motion.div>

        <div className="hero-socials" aria-label="Social profiles">
          <a href="https://github.com/kurabachew-abeje" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18} /><span>GitHub</span><MoveUpRight size={12} aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/sagg-boy-753712456/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /><span>LinkedIn</span><MoveUpRight size={12} aria-hidden="true" /></a>
        </div>
      </div>

      <div className="hero-art-wrap">
        <div className="hero-art-backdrop" aria-hidden="true" />
        <ProfileVisual />
        <div className="floating-note note-student"><span className="note-symbol">✳</span><span>Learning by<br />building</span></div>
        <div className="floating-note note-role"><span className="role-label">CURRENT FOCUS</span><span>Web · Mobile · Data</span></div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to about section"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></a>
    </section>
  )
}
