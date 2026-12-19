import { BriefcaseBusiness, Code2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '../data/content'
import FeedbackForm from '../components/feedback/FeedbackForm'
import ReviewsPanel from '../components/feedback/ReviewsPanel'

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(profile.emailSubject)}&body=${encodeURIComponent(profile.emailBody)}`
const whatsapp = `https://wa.me/${profile.phone.replace(/\D/g, '')}?text=${encodeURIComponent(profile.whatsappMessage)}`

export default function Contact() {
  return <main className="page-main"><section className="page-hero container contact-hero"><span className="eyebrow">CONTACT / COLLABORATION</span><h1>Have something worth <em>building?</em></h1><p>I’m open to backend engineering opportunities, internships, freelance work, and conversations with people building useful software.</p><a className="button button-primary" href={mailto}><Mail size={17}/> Start a conversation</a></section>
    <section className="container contact-layout"><div className="contact-methods"><a className="contact-method" href={mailto}><Mail/><span><small>EMAIL</small><strong>{profile.email}</strong></span></a><a className="contact-method" href={profile.phoneLink}><Phone/><span><small>PHONE</small><strong>{profile.phone}</strong></span></a><a className="contact-method" href={whatsapp} target="_blank" rel="noreferrer"><Send/><span><small>WHATSAPP</small><strong>Message me directly</strong></span></a><a className="contact-method" href={profile.github} target="_blank" rel="noreferrer"><Code2/><span><small>GITHUB</small><strong>{profile.githubName}</strong></span></a><a className="contact-method" href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness/><span><small>LINKEDIN</small><strong>linkedin.com/in/jamesbrian254</strong></span></a><div className="contact-method contact-location"><MapPin/><span><small>LOCATION</small><strong>{profile.location}</strong></span></div></div>
      <aside className="contact-profile"><a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-profile-image"><img src={profile.portrait} alt={`Connect with ${profile.name} on LinkedIn`}/><span><BriefcaseBusiness size={16}/> LinkedIn</span></a><div><h2>{profile.name}</h2><p>{profile.role} · {profile.focus}</p><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <BriefcaseBusiness size={16}/></a></div></aside>
    </section>
    <section className="section feedback-section" id="feedback"><div className="container"><ReviewsPanel/><div className="feedback-layout"><div><span className="eyebrow">CLIENT FEEDBACK</span><h2>Share your experience.</h2><p>Clients and collaborators can leave a rating and comments. Every submission is reviewed before any public display. Online submissions activate once the secure service is configured.</p><div className="feedback-empty">New reviews are private until approved. Public display follows the permission you select below.</div></div><FeedbackForm/></div></div></section>
  </main>
}
