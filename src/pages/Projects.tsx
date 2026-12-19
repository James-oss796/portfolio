import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/content'
import SectionHeading from '../components/ui/SectionHeading'
import ProjectCard from '../components/projects/ProjectCard'

export default function Projects() {
  return <main className="page-main"><section className="page-hero container"><span className="eyebrow">PORTFOLIO / SELECTED WORK</span><h1>Projects & <em>case studies.</em></h1><p>A mix of backend development, deployed applications, and system design. The status on each project describes its current stage.</p><div className="page-hero-links"><span>{String(projects.length).padStart(2, '0')} PROJECTS</span><Link to="/playground">Try the API explorer <ArrowUpRight size={16}/></Link></div></section><section className="container page-section"><SectionHeading eyebrow="PROJECT INDEX" title="From working software to proposed systems."/><div className="projects-grid projects-grid-all">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index}/>)}</div></section></main>
}
