import { ArrowUpRight, Github, Linkedin, MoveUp } from 'lucide-react'

const links = [['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['education', 'Education'], ['contact', 'Contact']]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <div className="footer-brand"><a className="wordmark" href="#home"><span className="wordmark-mark">K</span><span>Kurabachew<span className="wordmark-period">.</span></span></a><p>Software Engineering student building practical web and mobile applications in Ethiopia.</p></div>
        <div className="footer-links"><span className="footer-label">EXPLORE</span>{links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        <div className="footer-links"><span className="footer-label">CONNECT</span><a href="mailto:kuruabeje7@gmail.com">Email <ArrowUpRight size={13} /></a><a href="https://github.com/kurabachew-abeje" target="_blank" rel="noreferrer"><Github size={14} /> GitHub <ArrowUpRight size={13} /></a><a href="https://www.linkedin.com/in/sagg-boy-753712456/" target="_blank" rel="noreferrer"><Linkedin size={14} /> LinkedIn <ArrowUpRight size={13} /></a></div>
        <a className="back-top" href="#home" aria-label="Back to top"><MoveUp size={18} /></a>
      </div>
      <div className="footer-bottom page-width"><span>© {new Date().getFullYear()} Kurabachew Abeje. All rights reserved.</span><span>Designed &amp; built with care <i aria-hidden="true">✳</i></span></div>
    </footer>
  )
}
