import { ArrowUp, BriefcaseBusiness, Code2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/content'

export default function Footer() {
  return <footer className="site-footer"><div className="container footer-inner">
    <Link to="/" className="brand footer-brand"><span className="brand-mark">JB<span>.</span></span><span className="brand-name">James Brian<small>BACKEND ENGINEER</small></span></Link>
    <p>Building useful software, one clear system at a time.</p>
    <div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Code2 size={17}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><BriefcaseBusiness size={17}/></a><a href="#top" aria-label="Back to top"><ArrowUp size={17}/></a></div>
    <small>© {new Date().getFullYear()} James Brian Ndung’u · Nakuru, Kenya</small>
  </div></footer>
}
