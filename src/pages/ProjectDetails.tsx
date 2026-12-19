import { Link, useParams } from 'react-router-dom'
import { education, projects } from '../data/content'
import { ArchitectureDiagram, ERDiagram, FlowDiagram } from '../components/projects/Diagrams'
import { CaseStudyNav, DecisionCard, StackMap } from '../components/projects/CaseStudyBlocks'
import { ProjectHero, ScreenshotGrid } from '../components/projects/ProjectMedia'
import SectionDivider from '../components/ui/SectionDivider'

export default function ProjectDetails() {
  const { id } = useParams()
  const index = projects.findIndex((project) => project.id === id)
  const project = projects[index]
  if (!project) return <main className="page-main container not-found"><span className="eyebrow">404 / PROJECT NOT FOUND</span><h1>That project isn’t here.</h1><Link className="text-link" to="/projects">See all projects</Link></main>
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const visuals = project.visuals
  const sections = [
    { id: 'overview', label: 'Overview' },
    ...(visuals?.problem ? [{ id: 'problem', label: 'Problem' }] : []),
    ...(visuals?.architecture ? [{ id: 'architecture', label: 'Architecture' }] : []),
    ...(visuals?.flow ? [{ id: 'workflow', label: 'Workflow' }] : []),
    { id: 'features', label: 'Project details' },
    ...(project.decisions.length ? [{ id: 'decisions', label: 'Decisions' }] : []),
    { id: 'data-model', label: 'Data model' }, { id: 'stack', label: 'Stack' },
    { id: 'outcome', label: 'Outcome' }, { id: 'links', label: 'Links' },
  ]
  return <main className="page-main"><ProjectHero project={project} index={index}/><SectionDivider variant="hairline"/><div className="container case-layout"><div className="case-layout-main">
    <section className="case-study-section" id="overview"><span className="eyebrow">01 / OVERVIEW</span><h2>Project overview</h2><p>{project.summary}</p></section>
    {visuals?.problem && <section className="case-study-section" id="problem"><span className="eyebrow">02 / PROBLEM</span><h2>The problem being addressed</h2><p>{visuals.problem}</p></section>}
    {visuals?.architecture && <section className="case-study-section" id="architecture"><span className="eyebrow">03 / ARCHITECTURE</span><h2>How the pieces connect</h2><ArchitectureDiagram graph={visuals.architecture} title={`${project.name} system overview`}/></section>}
    {visuals?.flow && <section className="case-study-section" id="workflow"><span className="eyebrow">04 / WORKFLOW</span><h2>Workflow represented in the project notes</h2><FlowDiagram graph={visuals.flow} title={`${project.name} workflow`}/></section>}
    <section className="case-study-section" id="features"><span className="eyebrow">05 / PROJECT DETAILS</span><h2>Implementation notes</h2><ul className="case-list">{project.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul></section>
    {project.decisions.length > 0 && <section className="case-study-section" id="decisions"><span className="eyebrow">06 / TECHNICAL DECISIONS</span><h2>Decisions described in the available notes</h2><div className="decision-grid">{project.decisions.map((decision) => <DecisionCard key={decision} decision={decision}/>)}</div></section>}
    <section className="case-study-section" id="data-model"><span className="eyebrow">07 / DATA MODEL</span><h2>Data and persistence</h2>{visuals?.tables?.length ? <ERDiagram tables={visuals.tables}/> : <p>Table relationships and schema fields were not specified in the available project notes, so this page does not infer an ER diagram.</p>}</section>
    <section className="case-study-section" id="stack"><span className="eyebrow">08 / STACK</span><h2>Technologies used</h2><StackMap items={project.stack}/></section>
    <section className="case-study-section" id="outcome"><span className="eyebrow">09 / OUTCOME & NEXT STEPS</span><h2>Current state</h2><p>{visuals?.outcome ?? `This project is marked ${project.status.toLowerCase()}. The available notes do not include outcome measurements.`}</p>{visuals?.nextSteps?.length ? <ul className="case-list">{visuals.nextSteps.map((step) => <li key={step}>{step}</li>)}</ul> : <p>Additional next steps are not specified in the current notes.</p>}</section>
    <section className="case-study-section" id="links"><span className="eyebrow">10 / VISUALS & LINKS</span><h2>Project visuals</h2><ScreenshotGrid visuals={visuals?.gallery}/>{project.id === 'pesachain' && <p className="project-disclaimer">Conceptual design · this is a design-stage project, not a deployed application.</p>}{project.id === 'order-processing-system' && <p className="project-disclaimer">In progress · the project notes describe ongoing implementation work.</p>}<p className="education-footnote">James is studying for a BSc in Computer Science at {education.institution}, expected completion {education.completion}.</p></section>
    </div><CaseStudyNav sections={sections}/></div>
    <nav className="container project-pager" aria-label="Project navigation"><Link to={`/project/${previous.id}`}><span>Previous project</span><b>{previous.name}</b></Link><Link to={`/project/${next.id}`}><span>Next project</span><b>{next.name}</b></Link></nav></main>
}
