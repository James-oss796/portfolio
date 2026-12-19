import { useState } from 'react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import type { Project } from '../../data/content'
import TechBadge from '../ui/TechBadge'
import Button from '../ui/Button'

function ProjectArtwork({ project }: { project: Project }) {
  const screenshot = project.visuals?.gallery?.find((item) => item.kind === 'Screenshot')
  const [sourceIndex, setSourceIndex] = useState(0)
  const sources = [screenshot?.src, project.preview].filter((source): source is string => Boolean(source))
  const source = sources[sourceIndex]
  const visualKind = source === screenshot?.src ? 'Screenshot' : 'Illustration'
  const [loaded, setLoaded] = useState(false)
  return <div className={`project-artwork ${source ? 'has-preview' : 'no-preview'}`}>
    {source ? <><div className={`project-image-skeleton ${loaded ? 'is-loaded' : ''}`} aria-hidden="true"/><img className={loaded ? 'image-revealed' : 'image-pending'} src={source} alt={source === screenshot?.src ? screenshot.alt : `${project.name} illustration`} loading="lazy" width="960" height="540" onLoad={() => setLoaded(true)} onError={() => { if (sourceIndex < sources.length - 1) { setLoaded(false); setSourceIndex((index) => index + 1) } }}/><span className="preview-kind">{visualKind}</span></> : <div className="project-art-placeholder"><span>Project preview not supplied</span></div>}
    <div className="project-quick-peek"><b>Project details</b><ul>{project.facts.slice(0, 2).map((fact) => <li key={fact}>{fact}</li>)}</ul></div>
  </div>
}

const statusLabels: Record<Project['status'], string> = { Deployed: 'Live', 'In progress': 'In progress', 'Design stage': 'Design', 'Needs review': 'Needs review' }

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return <motion.article className="project-card surface-glass" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.42, delay: (index % 3) * 0.06 }}>
    <Link to={`/project/${project.id}`} className="project-card-link" aria-label={`Open ${project.name} case study`}><ProjectArtwork project={project}/><div className="project-card-body"><div className="project-meta"><span>{project.category}</span><span className={`status-pill status-${project.status.toLowerCase().replaceAll(' ', '-')}`}>{statusLabels[project.status]}</span></div><h3>{project.name}</h3><p>{project.summary}</p><div className="project-stack">{project.stack.slice(0, 5).map((item) => <TechBadge key={item} name={item}/>)}{project.stack.length > 5 && <span className="tech-more">+{project.stack.length - 5} more</span>}</div></div></Link>
    <div className="project-card-actions"><Button to={`/project/${project.id}`} variant="primary" size="sm">Case study</Button>{project.live && <Button href={project.live} target="_blank" variant="secondary" size="sm" leadingIcon={<ExternalLink size={14}/>}>Live site</Button>}</div>
  </motion.article>
}
