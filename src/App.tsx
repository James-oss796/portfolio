import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ThemeController from './components/layout/ThemeController'
import PaletteController from './components/layout/PaletteController'
import { BackToTop, CommandPalette, MobileContactBar, ScrollProgress, ScrollRevealController, ToastViewport } from './components/layout/SiteUtilities'
import Logo from './components/ui/Logo'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import Skills from './pages/Skills'
import Experience from './pages/Experience'
import About from './pages/About'
import Contact from './pages/Contact'
import { profile, projects } from './data/content'

const Playground = lazy(() => import('./pages/Playground'))

function RouteView() {
  const location = useLocation()
  useEffect(() => {
    const project = location.pathname.startsWith('/project/') ? projects.find((item) => item.id === location.pathname.split('/')[2]) : undefined
    const routeName: Record<string, string> = { '/': 'Home', '/projects': 'Projects', '/skills': 'Skills', '/experience': 'Experience', '/about': 'About', '/playground': 'Engineering Playground', '/contact': 'Contact' }
    const title = project ? `${project.name} — ${profile.name}` : `${routeName[location.pathname] ?? 'Page not found'} — ${profile.name}`
    const description = project?.summary ?? (location.pathname === '/' ? `${profile.role} in ${profile.location}, focused on ${profile.focus}. Explore projects, engineering notes, and ways to connect.` : `Explore ${routeName[location.pathname]?.toLowerCase() ?? 'this page'} from ${profile.name}, ${profile.role} focused on ${profile.focus}.`)
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
  }, [location.pathname])
  return <AnimatePresence mode="wait" initial={false}>
    <motion.div key={location.pathname} className="route-view" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/project/:id" element={<ProjectDetails />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/about" element={<About />} />
        <Route path="/playground" element={<Suspense fallback={<main className="page-main container"><p>Loading the engineering lab…</p></main>}><Playground /></Suspense>} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<main className="page-main container not-found"><Logo size="lg"/><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>This route doesn’t exist.</h1><Link className="text-link" to="/">Return home</Link><Link className="text-link" to="/contact">Contact me</Link></main>} />
      </Routes>
    </motion.div>
  </AnimatePresence>
}

function App() {
  return <MotionConfig reducedMotion="user"><ThemeController><PaletteController><BrowserRouter><a className="skip-link" href="#main-content">Skip to content</a><ScrollProgress/><ScrollRevealController/><Navbar /><div id="main-content" tabIndex={-1}><RouteView /></div><Footer /><CommandPalette/><ToastViewport/><BackToTop/><MobileContactBar/></BrowserRouter></PaletteController></ThemeController></MotionConfig>
}

export default App
