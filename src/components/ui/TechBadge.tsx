import { useState } from 'react'
import { technologyIconSlugs } from '../../data/content'

export default function TechBadge({ name }: { name: string }) {
  const [failed, setFailed] = useState(false)
  const slug = technologyIconSlugs[name]
  return <span className="tech-badge">{slug && !failed ? <img src={`https://cdn.simpleicons.org/${slug}`} alt="" loading="lazy" onError={() => setFailed(true)} /> : <span className="tech-initial" aria-hidden="true">{name.slice(0, 1)}</span>}{name}</span>
}
