import { useEffect, useState } from 'react'
import TechBadge from '../ui/TechBadge'

export function DecisionCard({ decision, why, tradeOff }: { decision: string; why?: string; tradeOff?: string }) {
  return <article className="decision-card surface-glass"><div><span className="eyebrow">DECISION</span><p>{decision}</p></div>{why && <div><span className="eyebrow">WHY</span><p>{why}</p></div>}<div><span className="eyebrow">TRADE-OFF</span><p>{tradeOff ?? 'A specific trade-off is not documented in the available project notes.'}</p></div></article>
}

export function StackMap({ items }: { items: string[] }) {
  return <div className="stack-map" aria-label="Project technology stack">{items.map((item) => <TechBadge key={item} name={item}/>)}</div>
}

export function CaseStudyNav({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? '')
  useEffect(() => {
    const elements = sections.map(({ id }) => document.getElementById(id)).filter((node): node is HTMLElement => node !== null)
    if (!elements.length || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => { const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (visible) setActive(visible.target.id) }, { rootMargin: '-18% 0px -68% 0px', threshold: [0, .25, .6] })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [sections])
  return <nav className="case-study-nav" aria-label="On this page"><span className="eyebrow">ON THIS PAGE</span>{sections.map((section) => <a key={section.id} href={`#${section.id}`} className={active === section.id ? 'active' : ''} aria-current={active === section.id ? 'location' : undefined}>{section.label}</a>)}</nav>
}

