import { Link } from 'react-router-dom'
import Logo from '../ui/Logo'
import { useContext } from 'react'
import { PaletteContext } from '../../contexts/PaletteContext'
import { useLocation } from 'react-router-dom'
import Button from '../ui/Button'
import { Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const { advancePalette } = useContext(PaletteContext)
  const location = useLocation()
  return <footer className="site-footer"><div className="container footer-inner">
    <Link to="/" className="brand footer-brand" aria-label="James Brian Ndung'u, home" onClick={() => { if (location.pathname !== '/') advancePalette() }}><Logo size="sm"/><span className="brand-name">James Brian<small>BACKEND ENGINEER</small></span></Link>
    <p>Building useful software, one clear system at a time.</p>
    <div className="footer-links"><Button to="/contact" variant="outline" size="sm" leadingIcon={<Mail size={15}/>}>Contact me</Button></div>
    <small>Designed and built by James Brian Ndung’u · <MapPin size={12}/> Nakuru, Kenya</small>
  </div></footer>
}
