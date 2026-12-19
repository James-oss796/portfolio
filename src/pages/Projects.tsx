import { useSearchParams } from 'react-router-dom'
import { profile, projects, technologyGroups } from '../data/content'
import SectionHeading from '../components/ui/SectionHeading'
import ProjectCard from '../components/projects/ProjectCard'
import Button from '../components/ui/Button'
import { Download, Globe, Layers, Mail } from 'lucide-react'

const filters = [
  { id: 'all', label: 'All' }, { id: 'backend', label: 'Backend' }, { id: 'full-stack', label: 'Full-stack' }, { id: 'live', label: 'Live' }, { id: 'in-progress', label: 'In progress' },
] as const

type Filter = (typeof filters)[number]['id']

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('filter') as Filter | null
  const active = filters.some((filter) => filter.id === requested) ? requested ?? 'all' : 'all'
  const visible = projects.filter((project) => {
    if (active === 'backend') return project.category.toLowerCase().includes('backend') || project.stack.some((technology) => ['Spring Boot', 'Hono', 'Java'].includes(technology))
    if (active === 'full-stack') return project.category.toLowerCase().includes('full-stack') || project.category.toLowerCase().includes('hospital')
    if (active === 'live') return project.status === 'Deployed'
    if (active === 'in-progress') return project.status === 'In progress'
    return true
  })
  const choose = (filter: Filter) => { const next = new URLSearchParams(params); if (filter === 'all') next.delete('filter'); else next.set('filter', filter); setParams(next) }
  const liveCount = projects.filter((project) => project.live).length
  const technologyCount = new Set(technologyGroups.flatMap((group) => group.items)).size
  return <main className="page-main"><section className="page-hero container"><span className="eyebrow">PORTFOLIO / SELECTED WORK</span><h1>Projects & <em>case studies.</em></h1><p>A mix of backend development, deployed applications, and system design. The status on each project describes its current stage.</p><div className="page-hero-links"><span>{String(visible.length).padStart(2, '0')} PROJECTS</span><a href="/playground">Explore the API simulation</a></div></section><section className="container project-proof-row" aria-label="Project facts"><div><Globe size={18}/><span><b>{liveCount} live project links</b><small>Verified demos</small></span></div><div><Layers size={18}/><span><b>{technologyCount} technologies</b><small>Across the documented toolkit</small></span></div><div className="proof-statuses">{(['Deployed', 'In progress', 'Design stage', 'Needs review'] as const).map((status) => <span key={status} className={`status-pill status-${status.toLowerCase().replaceAll(' ', '-')}`}>{status === 'Deployed' ? 'Live' : status === 'Design stage' ? 'Design' : status}</span>)}</div><Button href={profile.cv} download variant="outline" size="sm" leadingIcon={<Download size={15}/>}>Download resume</Button></section><section className="container page-section"><SectionHeading eyebrow="PROJECT INDEX" title="From working software to proposed systems."/><div className="project-filters" role="group" aria-label="Filter projects">{filters.map((filter) => <Button key={filter.id} type="button" size="sm" variant={active === filter.id ? 'primary' : 'outline'} ariaLabel={`Show ${filter.label} projects`} onClick={() => choose(filter.id)}>{filter.label}</Button>)}</div><div className="projects-grid projects-grid-all" aria-live="polite">{visible.map((project, index) => <ProjectCard key={project.id} project={project} index={index}/>)}</div>{visible.length === 0 && <p className="figure-empty">No projects match this filter.</p>}</section><section className="container projects-contact-next"><p>Have a problem that could use a practical solution?</p><Button to="/contact" leadingIcon={<Mail size={16}/>}>Contact me</Button></section></main>
}
