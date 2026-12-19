import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { useState } from 'react'
import type { Project } from '../../data/content'
import TechBadge from '../ui/TechBadge'

function ProjectArtwork({ project }: { project: Project }) {
  const [imageAvailable, setImageAvailable] = useState(Boolean(project.preview))
  const hasPreview = Boolean(project.preview) && imageAvailable
  return <div className={`project-artwork ${hasPreview ? 'has-preview' : ''}`}>
    {hasPreview ? <img src={project.preview} alt={`${project.name} application screenshot`} loading="lazy" onError={() => setImageAvailable(false)} /> : <div className={`artwork-schematic artwork-${project.id}`} aria-hidden="true"><div className="schematic-top"><i/><i/><i/><span>{project.name.toLowerCase().replaceAll(' ', '-')}</span></div><div className="schematic-body"><div className="schematic-sidebar"><b/><i/><i/><i/></div><div className="schematic-content"><b/><i/><i/><div className="schematic-grid"><i/><i/><i/></div></div></div></div>}
    {!hasPreview && <span className="preview-caption">Conceptual project illustration · not a product screenshot</span>}
    <span className="project-open" aria-hidden="true"><ArrowUpRight size={19}/></span>
  </div>
}

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return <motion.article className="project-card" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.42, delay: (index % 3) * 0.06 }}>
    <Link to={`/project/${project.id}`} className="project-card-link" aria-label={`Read ${project.name} case study`}><ProjectArtwork project={project}/><div className="project-card-body"><div className="project-meta"><span>{project.category}</span><span className={`status-pill status-${project.status.toLowerCase().replaceAll(' ', '-')}`}>{project.status}</span></div><h3>{project.name}<ArrowUpRight size={18}/></h3><p>{project.summary}</p><span className="project-focus"><b>Focus</b>{project.focus}</span><div className="project-stack">{project.stack.slice(0, 4).map((item) => <TechBadge key={item} name={item}/>)}</div></div></Link>
    <div className="project-card-actions"><Link to={`/project/${project.id}`} className="text-link">Read case study <ArrowUpRight size={15}/></Link><span className="project-external-actions">{project.repository && <a className="quiet-link" href={project.repository} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub repository`}><Code2 size={14}/> Source</a>}{project.live && <a className="quiet-link" href={project.live} target="_blank" rel="noreferrer">Live <ExternalLink size={14}/></a>}</span></div>
  </motion.article>
}
