import { useReducedMotion } from 'motion/react'
import { motion } from 'motion/react'
import type { ProjectVisuals } from '../../data/content'

type Graph = NonNullable<ProjectVisuals['architecture']>

export function ArchitectureDiagram({ graph, title = 'Conceptual architecture' }: { graph: Graph; title?: string }) {
  const reduce = useReducedMotion()
  const width = Math.max(920, graph.nodes.length * 190)
  const nodeWidth = Math.min(164, width / graph.nodes.length - 22)
  const nodes = graph.nodes.map((node, index) => ({ ...node, x: 20 + index * (width / graph.nodes.length) + (width / graph.nodes.length - nodeWidth) / 2, y: 62 + (index % 2) * 56 }))
  const nodeById = new Map(nodes.map((node) => [node.id, node]))
  return <figure className="architecture-figure"><figcaption><span>Conceptual diagram</span><b>{title}</b></figcaption>
    <svg className="architecture-svg architecture-desktop" viewBox={`0 0 ${width} 240`} role="img" aria-label={`${title}: ${graph.nodes.map((node) => node.label).join(', ')}`}>
      <defs><marker id="architecture-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-primary)"/></marker></defs>
      {graph.edges.map((edge) => { const from = nodeById.get(edge.from); const to = nodeById.get(edge.to); if (!from || !to) return null; const x1 = from.x + nodeWidth; const y1 = from.y + 44; const x2 = to.x; const y2 = to.y + 44; return <g key={`${edge.from}-${edge.to}`}><motion.path d={`M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`} fill="none" stroke="var(--accent-primary)" strokeWidth="2" markerEnd="url(#architecture-arrow)" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: .4 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }}/>{edge.label && <text className="diagram-edge-label" x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 8}>{edge.label}</text>}</g> })}
      {nodes.map((node) => <g key={node.id}><rect x={node.x} y={node.y} width={nodeWidth} height="88" rx="12" fill="var(--surface)" stroke="var(--border-tint)" strokeWidth="2"/><text className="diagram-node-label" x={node.x + nodeWidth / 2} y={node.y + 38} textAnchor="middle">{node.label}</text>{node.note && <text className="diagram-node-note" x={node.x + nodeWidth / 2} y={node.y + 60} textAnchor="middle">{node.note}</text>}</g>)}
    </svg>
    <div className="architecture-mobile" aria-label={`${title}, vertical relationship list`}>{graph.edges.map((edge) => { const from = graph.nodes.find((node) => node.id === edge.from); const to = graph.nodes.find((node) => node.id === edge.to); if (!from || !to) return null; return <div className="architecture-mobile-edge" key={`${edge.from}-${edge.to}`}><b>{from.label}</b><span aria-hidden="true">↓</span><b>{to.label}</b>{edge.label && <small>{edge.label}</small>}</div> })}</div>
  </figure>
}

export function FlowDiagram({ graph, title = 'Workflow' }: { graph: Graph; title?: string }) { return <ArchitectureDiagram graph={graph} title={title}/> }

export function ERDiagram({ tables }: { tables: NonNullable<ProjectVisuals['tables']> }) {
  return <div className="er-diagram" aria-label="Conceptual relational data model">{tables.map((table) => <article className="er-table" key={table.name}><h3>{table.name}</h3><ul>{table.fields.map((field) => <li key={field}>{field}</li>)}</ul></article>)}</div>
}
