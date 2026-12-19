import { Link } from 'react-router-dom'
import { skills, technologyGroups } from '../data/content'
import SectionHeading from '../components/ui/SectionHeading'
import TechBadge from '../components/ui/TechBadge'
import SectionDivider from '../components/ui/SectionDivider'

export default function Skills() {
  return <main className="page-main"><section className="page-hero container"><span className="eyebrow">ENGINEERING TOOLKIT</span><h1>Skills I’m building <em>with purpose.</em></h1><p>A practical view of the languages, backend tools, databases, and foundations present in my project work and CV.</p></section><section className="container page-section"><div className="skill-detail-grid">{skills.map((skill, index) => <article className="skill-detail-card surface-glass" key={skill.name}><span className="skill-count">0{index + 1} / {skill.group.toUpperCase()}</span><h2>{skill.name}</h2><p>{skill.description}</p></article>)}</div></section><SectionDivider variant="wave"/><section className="section section-alt"><div className="container"><SectionHeading eyebrow="TECHNOLOGY GROUPS" title="Tools used across projects."/><div className="technology-groups">{technologyGroups.map((group) => <article className="technology-group surface-glass" key={group.title}><h3>{group.title}</h3><div className="tech-showcase">{group.items.map((item) => <TechBadge key={item} name={item}/>)}</div></article>)}</div></div></section><section className="container skills-footer"><p>These tools reflect hands-on project work and coursework; they are not a claim of seniority.</p><Link to="/projects" className="text-link">See the projects </Link></section></main>
}
