import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUp, BriefcaseBusiness, Check, Download, Mail, Moon, Phone, Search, Sun, Terminal, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { profile, projects } from '../../data/content'
import { palettes, type Palette } from '../../contexts/PaletteContext'
import { useContext } from 'react'
import { PaletteContext } from '../../contexts/PaletteContext'
import useTheme from '../../hooks/useTheme'

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const update = () => { const max = document.documentElement.scrollHeight - window.innerHeight; setProgress(max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0) }
    update(); window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return <div className="scroll-progress" role="progressbar" aria-label="Page scroll progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><span style={{ width: `${progress}%` }}/></div>
}

export function ScrollRevealController() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('reveal-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.08, rootMargin: '0px 0px -5% 0px' })
    const observe = (root: ParentNode) => root.querySelectorAll<HTMLElement>('main section:not(.hero-section), main > article').forEach((element) => {
      if (!element.classList.contains('reveal-visible') && !element.classList.contains('reveal-pending')) { element.classList.add('reveal-pending'); observer.observe(element) }
    })
    observe(document)
    const mutations = new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach((node) => { if (node instanceof HTMLElement) observe(node) })))
    mutations.observe(document.getElementById('main-content') ?? document.body, { childList: true, subtree: true })
    return () => { observer.disconnect(); mutations.disconnect() }
  }, [])
  return null
}

export function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => { const update = () => setVisible(window.scrollY > 550); window.addEventListener('scroll', update, { passive: true }); return () => window.removeEventListener('scroll', update) }, [])
  if (!visible) return null
  return <button className="back-to-top" type="button" aria-label="Back to top" title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={18}/></button>
}

export function MobileContactBar() {
  const location = useLocation()
  const [nearEnd, setNearEnd] = useState(false)
  useEffect(() => {
    const target = document.querySelector('.final-cta')
    if (!target || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setNearEnd(entry.isIntersecting), { threshold: 0.05 })
    observer.observe(target)
    return () => observer.disconnect()
  }, [location.pathname])
  if (location.pathname === '/contact' || nearEnd) return null
  return <div className="mobile-contact-bar"><Link to="/contact">Contact me</Link></div>
}

export function ToastViewport() {
  const [message, setMessage] = useState('')
  useEffect(() => {
    const onToast = (event: Event) => { const detail = (event as CustomEvent<string>).detail; setMessage(detail); window.setTimeout(() => setMessage(''), 2400) }
    window.addEventListener('jb:toast', onToast)
    return () => window.removeEventListener('jb:toast', onToast)
  }, [])
  return message ? <div className="copy-toast" role="status" aria-live="polite">{message}</div> : null
}

type Action = { label: string; icon: typeof Search; run: () => void }
export function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()
  const { toggleTheme, theme } = useTheme()
  const { choosePalette } = useContext(PaletteContext)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setQuery(''); setOpen(true) } }
    const onOpen = () => { setQuery(''); setOpen(true) }
    window.addEventListener('keydown', onKey); window.addEventListener('jb:open-command-palette', onOpen)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('jb:open-command-palette', onOpen) }
  }, [])
  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) dialog.current.showModal()
    if (!open && dialog.current?.open) dialog.current.close()
  }, [open])

  const actions = useMemo<Action[]>(() => {
    const routeActions = [
      ['Home', '/', Search], ['Projects', '/projects', Terminal], ['Skills', '/skills', Terminal], ['Experience', '/experience', BriefcaseBusiness], ['About', '/about', Search], ['Playground', '/playground', Terminal], ['Contact', '/contact', Mail],
    ] as const
    const routes: Action[] = routeActions.map(([label, path, icon]) => ({ label: `Go to ${label}`, icon, run: () => { navigate(path); setOpen(false) } }))
    const projectActions: Action[] = projects.map((project) => ({ label: `Open project ${project.name}`, icon: Terminal, run: () => { navigate(`/project/${project.id}`); setOpen(false) } }))
    const paletteActions: Action[] = palettes.map((palette: Palette) => ({ label: `Set ${palette} accent palette`, icon: Check, run: () => { choosePalette(palette); setMessage(`${palette} palette pinned`) } }))
    return [...routes, ...projectActions, { label: 'Copy email address', icon: Mail, run: () => { navigator.clipboard.writeText(profile.email).then(() => setMessage('Email address copied')).catch(() => setMessage('Clipboard access is unavailable')) } }, { label: 'Call James', icon: Phone, run: () => { window.location.href = profile.phoneLink; setOpen(false) } }, { label: 'Open WhatsApp', icon: Phone, run: () => { window.open(`https://wa.me/${profile.phone.replace(/\D/g, '')}?text=${encodeURIComponent(profile.whatsappMessage)}`, '_blank', 'noopener,noreferrer'); setOpen(false) } }, { label: 'Download resume', icon: Download, run: () => { const link = document.createElement('a'); link.href = profile.cv; link.download = 'James_swe_Resume.pdf'; link.click(); setOpen(false) } }, { label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`, icon: theme === 'dark' ? Sun : Moon, run: () => { toggleTheme(); setOpen(false) } }, ...paletteActions]
  }, [choosePalette, navigate, theme, toggleTheme])
  const visibleActions = actions.filter((action) => action.label.toLowerCase().includes(query.toLowerCase())).slice(0, 16)
  return <dialog ref={dialog} className="command-palette" aria-label="Command palette" onClose={() => setOpen(false)} onCancel={() => setOpen(false)}><form method="dialog"><label className="sr-only" htmlFor="command-search">Search pages and actions</label><input id="command-search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages, projects, and actions…"/><button type="button" className="icon-button command-close" onClick={() => setOpen(false)} aria-label="Close command palette"><X size={18}/></button></form><div className="command-options">{visibleActions.map((action) => <button type="button" key={action.label} onClick={action.run}><action.icon size={16}/><span>{action.label}</span></button>)}{!visibleActions.length && <p className="command-empty">No matching actions.</p>}</div>{message && <p role="status" className="command-empty">{message}</p>}</dialog>
}
