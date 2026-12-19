import { useEffect, useState } from 'react'
import { ArrowDown, Database, Mail, MapPin, Server, Terminal, Workflow, Cloud, Globe, Layers, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { education, experience, faq, guide, inspiration, profile, projects, services, technologyGroups, workProcess } from '../data/content'
import ProjectCard from '../components/projects/ProjectCard'
import SectionHeading from '../components/ui/SectionHeading'
import TechBadge from '../components/ui/TechBadge'
import RepositoryHighlights from '../components/social/RepositoryHighlights'
import TypewriterText from '../components/ui/TypewriterText'
import Button from '../components/ui/Button'
import SectionDivider from '../components/ui/SectionDivider'
import BrandIcon from '../components/ui/BrandIcon'

function MapPinIcon() { return <MapPin size={14} aria-hidden="true"/> }
function FileResumeIcon() { return <FileText size={15} aria-hidden="true"/> }

function InspirationCard() {
  const [index, setIndex] = useState(0)
  useEffect(() => { const timer = window.setInterval(() => setIndex((current) => (current + 1) % inspiration.length), 9000); return () => window.clearInterval(timer) }, [])
  return <div className="inspiration-card"><span className="eyebrow">A NOTE TO BUILD BY</span><p key={index}>{inspiration[index]}</p><div className="inspiration-controls" aria-label={`Inspiration ${index + 1} of ${inspiration.length}`}>{inspiration.map((_, i) => <button key={i} aria-label={`Show inspiration ${i + 1}`} aria-pressed={index === i} onClick={() => setIndex(i)}/>)}</div></div>
}

export default function Home() {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3)
  const technologies = [...new Set(technologyGroups.flatMap((group) => group.items))].slice(0, 10)
  return <main>
    <section className="hero-section"><div className="hero-atmosphere" aria-hidden="true"/><div className="container hero-layout">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
        <span className="availability"><i/> Open to backend roles, internships & freelance projects</span><span className="hero-kicker">BACKEND ENGINEER · NAKURU, KENYA · EAT</span>
        <h1>James Brian<br/><em>Ndung’u.</em></h1><p className="hero-role"><TypewriterText roles={profile.heroRoles ?? [profile.role]}/></p>
        <p className="hero-intro">I help turn practical problems into dependable REST APIs, relational data workflows, and full-stack or serverless applications.</p>
        <div className="hero-actions"><Button to="/contact" variant="primary" leadingIcon={<Mail size={17}/>}>Contact me</Button><Button to="/projects" variant="secondary" leadingIcon={<Layers size={17}/>}>View projects</Button></div>
      </motion.div>
      <motion.div className="hero-portrait-wrap" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.08 }}>
        <div className="portrait-backdrop"/><img className="hero-portrait" src={profile.portrait} alt={`Portrait of ${profile.name}`} fetchPriority="high"/><div className="portrait-caption"><span className="portrait-caption-icon"><Server size={17}/></span><span><b>Building with purpose</b><small>Engineering · problem solving · learning</small></span></div><span className="portrait-location">{profile.location}</span>
      </motion.div>
    </div><a className="scroll-cue" href="#explore">Explore the portfolio <ArrowDown size={15}/></a></section>

    <section className="at-a-glance container" aria-label="At a glance"><span>{profile.role}</span><div className="glance-stack">{['Java', 'Spring Boot', 'PostgreSQL'].map((technology) => <TechBadge key={technology} name={technology}/>)}</div><span><MapPinIcon/>{profile.location} · EAT</span><span>{profile.availability}</span><Button href={profile.cv} download variant="outline" size="sm" leadingIcon={<FileResumeIcon/>}>Download resume</Button></section>

    <section className="section guide-section" id="explore"><div className="container"><SectionHeading eyebrow="START HERE" title={<>A quick guide to <em>what I do.</em></>} description="Explore the work, tools, experience, and ideas behind my move into backend engineering."/><div className="guide-grid">{guide.map((item) => <Link to={item.href} className="guide-card" key={item.number}><span className="guide-number">{item.number}</span><h3>{item.title}</h3><p>{item.description}</p></Link>)}</div></div></section>

    <SectionDivider variant="rule" label="02 / Selected work"/>

    <section className="section projects-section"><div className="container"><SectionHeading eyebrow="SELECTED WORK" title={<>Work that shows how I <em>think.</em></>} description="Backend development, deployed applications, and system design. Each project is labelled by its current status." action={<Button to="/projects" variant="outline" leadingIcon={<Layers size={15}/>}>See all projects</Button>}/><div className="projects-grid">{featuredProjects.map((project, i) => <ProjectCard key={project.id} project={project} index={i}/>)}</div></div></section>

    <section className="section work-with-me-section"><div className="container"><SectionHeading eyebrow="WORK WITH ME" title={<>Useful software, built <em>around your needs.</em></>} description="I can help with focused backend and web application work using the tools I use in my own projects."/><div className="service-grid">{services.map((service) => { const ServiceIcon = service.icon === 'api' ? Workflow : service.icon === 'database' ? Database : service.icon === 'web' ? Globe : Cloud; const body = `Hi James,\\n\\nI would like to discuss ${service.title.toLowerCase()}.\\n\\nProject context:\\n`; const href = `mailto:${profile.email}?subject=${encodeURIComponent(`Let's collaborate: ${service.title}`)}&body=${encodeURIComponent(body)}`; return <article className="service-card surface-glass" key={service.id}><span className="service-icon"><ServiceIcon size={21}/></span><h3>{service.title}</h3><p>{service.description}</p><div className="service-tech">{service.stack.map((tech) => <TechBadge key={tech} name={tech}/>)}</div><Button href={href} variant="outline" size="sm" leadingIcon={<Mail size={14}/>}>Discuss this project</Button></article> })}</div></div></section>

    <section className="section process-section"><div className="container"><SectionHeading eyebrow="HOW WE CAN WORK TOGETHER" title={<>A clear route from idea <em>to handover.</em></>}/><ol className="process-steps">{workProcess.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, '0')}</span><div><b>{step.title}</b><p>{step.description}</p></div></li>)}</ol></div></section>

    <section className="container"><RepositoryHighlights/></section>

    <section className="section toolkit-section"><div className="container toolkit-layout"><div><SectionHeading eyebrow="TOOLS & TECHNOLOGIES" title={<>A practical <em>engineering toolkit.</em></>} description="Technologies I have used in projects, coursework, and hands-on development."/><Link className="text-link" to="/skills">Explore skills </Link></div><div className="tech-showcase">{technologies.map((technology) => <TechBadge key={technology} name={technology}/>)}</div></div></section>

    <section className="section approach-section"><div className="container approach-layout"><div><span className="eyebrow">HOW I APPROACH THE WORK</span><h2>Understand the system,<br/><em>then change it with care.</em></h2><p>My starting point is usually the path data takes: where a request comes in, which rules apply, what gets stored, and how failure is reported. That habit connects my backend projects with my earlier hands-on work diagnosing networks.</p><Link to="/about" className="text-link">Read my story </Link></div><div className="approach-cards"><article><span><Terminal size={18}/></span><h3>Trace the workflow</h3><p>Follow requests through validation and application logic.</p></article><article><span><Database size={18}/></span><h3>Respect the data</h3><p>Model relationships and make schema changes explicit.</p></article><article><span><Server size={18}/></span><h3>Make behaviour clear</h3><p>Keep service boundaries and failure paths understandable.</p></article></div></div></section>

    <section className="section lab-teaser-section"><div className="container lab-teaser"><div><span className="eyebrow">INTERACTIVE ENGINEERING LAB</span><h2>Explore the <em>request lifecycle.</em></h2><p>Send requests to a small local API simulation backed by the same project and skill data shown here.</p><Button to="/playground" leadingIcon={<Terminal size={16}/>}>Open the playground</Button></div><div className="terminal-preview"><div className="terminal-bar"><i/><i/><i/><span>local-api / request</span></div><pre><span className="terminal-method">GET</span> /v1/projects/koditrack{`\n\n`}<span className="terminal-muted">200 OK · application/json</span>{`\n`}{'{'} <span className="terminal-key">"status"</span>: <span className="terminal-string">"Live"</span> {'}'}</pre><small>LOCAL BROWSER SIMULATION</small></div></div></section>

    <section className="section experience-preview-section"><div className="container experience-preview-layout"><div><SectionHeading eyebrow="EXPERIENCE & EDUCATION" title={<>Learning through <em>building and doing.</em></>} description="Software development, field diagnostics, and computer science study shape the way I approach technical problems."/><Link to="/experience" className="text-link">See full experience </Link></div><div className="experience-preview-list">{experience.map((item) => <article key={item.role}><span className="timeline-mark"/><small>{item.period}</small><h3>{item.role}</h3><p>{item.organisation}</p></article>)}<article><span className="timeline-mark"/><small>{education.completion}</small><h3>{education.degree}</h3><p>{education.institution}</p></article></div></div></section>

    <section className="section about-preview-section"><div className="container about-preview"><div className="about-preview-photo blob-frame"><img src={profile.portrait} alt={`Portrait of ${profile.name}`} width="420" height="540" loading="lazy"/></div><div><span className="eyebrow">A LITTLE ABOUT ME</span><h2>From diagnosing networks to following the logic behind an application.</h2><p>{profile.about[0]}</p><p>I care about reliable data handling and maintainable backend services, and I’m looking for opportunities to contribute, learn, and build useful software with other people.</p><Button to="/about" variant="outline">Read my story</Button></div></div></section>

    <section className="section social-proof-section"><div className="container social-proof-layout"><div className="profile-cards"><a className="profile-card github-profile" href={profile.github} target="_blank" rel="noopener noreferrer"><img src="https://github.com/James-oss796.png" alt="James Brian’s GitHub profile avatar" loading="lazy"/><span className="profile-brand"><BrandIcon brand="github"/> GITHUB</span><b>{profile.githubName}</b><small>View my public profile and repositories</small></a><a className="profile-card linkedin-profile" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><img src={profile.portrait} alt="" loading="lazy"/><span className="profile-brand"><BrandIcon brand="linkedin"/> LINKEDIN</span><b>{profile.name}</b><small>{profile.role} · {profile.location}</small><span className="profile-connect">Connect on LinkedIn</span></a></div><div className="feedback-invite"><span className="eyebrow">CLIENT FEEDBACK</span><h2>Worked with me?</h2><p>Genuine client feedback is reviewed before it can appear on this site.</p><Button to="/contact#feedback" variant="outline">Share feedback</Button><div className="feedback-empty">No approved client reviews yet.</div></div></div></section>

    <section className="section home-faq-section"><div className="container"><SectionHeading eyebrow="COMMON QUESTIONS" title={<>Good to know <em>before we talk.</em></>}/><div className="home-faq">{faq.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div></section>

    <section className="section inspiration-section"><div className="container"><InspirationCard/></div></section>
    <section className="final-cta"><div className="container final-cta-inner"><div><span className="eyebrow">OPEN TO OPPORTUNITIES</span><h2>Let’s build something <em>useful.</em></h2><p>For backend roles, internships, freelance work, or a thoughtful technical collaboration.</p></div><div className="final-cta-actions"><Button to="/contact" variant="primary" leadingIcon={<Mail size={16}/>}>Contact me</Button></div></div></section>
  </main>
}
