import { useEffect, useState } from 'react'
import { ArrowUpRight, Code2, Menu, Moon, Sun, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../../data/content'
import useTheme from '../../hooks/useTheme'
import PWAInstall from './PWAInstall'

const links = [
  { to: '/', label: 'Home' }, { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' }, { to: '/experience', label: 'Experience' },
  { to: '/about', label: 'About' }, { to: '/playground', label: 'Playground' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [location.pathname])
  useEffect(() => {
    let previousY = window.scrollY
    let idleTimer = 0
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const currentY = window.scrollY
        setScrolled(currentY > 16)
        if (currentY < 80 || currentY < previousY - 3 || open) setVisible(true)
        else if (currentY > previousY + 3) setVisible(false)
        previousY = currentY
      })
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => setVisible(true), 240)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); window.clearTimeout(idleTimer); cancelAnimationFrame(frame) }
  }, [open])

  return <header id="top" className={`site-header ${visible ? 'header-visible' : 'header-hidden'} ${scrolled ? 'header-scrolled' : ''}`}>
    <nav className="nav-shell container" aria-label="Main navigation">
      <Link to="/" className="brand" aria-label="James Brian home"><span className="brand-mark">JB<span>.</span></span><span className="brand-name">James Brian<small>BACKEND ENGINEER</small></span></Link>
      <div className="desktop-nav">{links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{link.label}</NavLink>)}</div>
      <div className="nav-actions"><a className="icon-button github-nav" href={profile.github} target="_blank" rel="noreferrer" aria-label={`GitHub profile ${profile.githubName}`}><Code2 size={18} /></a><PWAInstall/><button className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button><Link className="nav-cta" to="/contact">Let’s talk <ArrowUpRight size={15} /></Link><button className="icon-button menu-toggle" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X size={20} /> : <Menu size={20} />}</button></div>
    </nav>
    {open && <div id="mobile-navigation" className="mobile-nav container"><div className="mobile-nav-links">{links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>{link.label}</NavLink>)}</div><Link className="mobile-contact" to="/contact" onClick={() => setOpen(false)}>Contact James <ArrowUpRight size={16}/></Link></div>}
  </header>
}
