import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Code2, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project, ProjectVisuals } from '../../data/content'
import Button from '../ui/Button'
import type { KeyboardEvent, ReactNode } from 'react'

type GalleryItem = NonNullable<ProjectVisuals['gallery']>[number]

export function BrowserFrame({ children }: { children: ReactNode }) {
  return <div className="browser-frame"><div className="browser-frame-bar"><span/><span/><span/><i>Project preview</i></div>{children}</div>
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return <div className="phone-frame"><div className="phone-frame-speaker"/>{children}</div>
}

export function ProjectHero({ project, index }: { project: Project; index: number }) {
  return <section className="case-hero container" aria-labelledby="case-title"><Link className="back-link" to="/projects">All projects</Link><div className="case-meta"><span>{project.category}</span><span className={`status-pill status-${project.status.toLowerCase().replaceAll(' ', '-')}`}>{project.status}</span><span>PROJECT / {String(index + 1).padStart(2, '0')}</span></div><h1 id="case-title">{project.name}<em>.</em></h1><p className="case-summary">{project.summary}</p><p className="case-role"><b>Contribution</b>{project.role}</p><div className="case-stack-summary">{project.stack.slice(0, 5).join(' · ')}</div><div className="case-hero-actions">{project.live && <Button href={project.live} target="_blank" variant="primary" leadingIcon={<ExternalLink size={15}/>}>Open live site</Button>}{project.repository && <Button href={project.repository} target="_blank" variant="secondary" leadingIcon={<Code2 size={15}/>}>View source</Button>}<Button to="/contact" variant="outline">Discuss this project</Button></div>{project.visuals?.gallery?.[0] && <div className="case-hero-preview"><Figure visual={project.visuals.gallery[0]}/></div>}</section>
}

function Figure({ visual, onOpen }: { visual: GalleryItem; onOpen?: () => void }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  if (failed) return <figure className="project-figure project-figure-fallback"><div className="figure-placeholder"><span>{visual.kind === 'Screenshot' ? 'Screenshot unavailable' : 'Illustration unavailable'}</span></div><figcaption><b>{visual.kind === 'Screenshot' ? 'Screenshot unavailable' : 'Illustration'}</b><span>{visual.caption}</span></figcaption></figure>
  const image = <img className={loaded ? 'image-revealed' : 'image-pending'} src={visual.src} alt={visual.alt} loading="lazy" width="1200" height="800" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
  return <figure className="project-figure">{visual.kind === 'Screenshot' ? <BrowserFrame>{image}</BrowserFrame> : image}<figcaption><b>{visual.kind}</b><span>{visual.caption}</span>{onOpen && <button type="button" onClick={onOpen} aria-label={`Open larger view: ${visual.alt}`}>View image <ExternalLink size={13}/></button>}</figcaption></figure>
}

export function ScreenshotGrid({ visuals = [] }: { visuals?: GalleryItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<number | null>(null)
  useEffect(() => { if (active !== null && dialog.current && !dialog.current.open) dialog.current.showModal() }, [active])
  const close = () => { dialog.current?.close(); setActive(null) }
  const move = (direction: number) => setActive((index) => index === null ? null : (index + direction + visuals.length) % visuals.length)
  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => { if (event.key === 'ArrowRight') { event.preventDefault(); move(1) } if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) } }
  if (!visuals.length) return <p className="figure-empty">No project screenshots are available yet. Diagrams below are based on the written project notes.</p>
  return <><div className="screenshot-grid">{visuals.map((visual, index) => <Figure key={visual.src} visual={visual} onOpen={() => setActive(index)}/>)}</div><dialog ref={dialog} className="image-lightbox" aria-label="Project image viewer" onClose={() => setActive(null)} onCancel={() => setActive(null)} onKeyDown={onKeyDown}><div className="lightbox-toolbar"><button type="button" onClick={() => move(-1)} aria-label="Previous image"><ArrowLeft/></button><span>{active === null ? '' : `${active + 1} of ${visuals.length}`}</span><button type="button" onClick={() => move(1)} aria-label="Next image"><ArrowRight/></button><button type="button" onClick={close} aria-label="Close image viewer">Close</button></div>{active !== null && <Figure key={visuals[active].src} visual={visuals[active]}/>}</dialog></>
}
