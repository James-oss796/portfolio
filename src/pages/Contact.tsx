import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Check, Copy, FileText, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/content'
import FeedbackForm from '../components/feedback/FeedbackForm'
import ReviewsPanel from '../components/feedback/ReviewsPanel'
import SectionDivider from '../components/ui/SectionDivider'
import Button from '../components/ui/Button'
import BrandIcon, { type BrandName } from '../components/ui/BrandIcon'

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(profile.emailSubject)}&body=${encodeURIComponent(profile.emailBody)}`
const whatsapp = `https://wa.me/${profile.phone.replace(/\D/g, '')}?text=${encodeURIComponent(profile.whatsappMessage)}`
const feedbackConfigured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY)

function CopyControl({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = () => navigator.clipboard.writeText(value).then(() => { setCopied(true); window.dispatchEvent(new CustomEvent('jb:toast', { detail: 'Copied' })); window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setCopied(false), 2000) }).catch(() => window.dispatchEvent(new CustomEvent('jb:toast', { detail: 'Clipboard access is unavailable' })))
  return <Button variant="outline" size="sm" iconOnly ariaLabel={copied ? `${label} copied` : `Copy ${label.toLowerCase()}`} tooltip={copied ? 'Copied' : `Copy ${label.toLowerCase()}`} leadingIcon={copied ? <Check size={16}/> : <Copy size={16}/>} onClick={copy}/>
}

function ContactCard({ brand, title, value, href, action, external = false, copyValue, lead }: { brand?: BrandName; title: string; value: string; href: string; action: string; external?: boolean; copyValue?: string; lead?: React.ReactNode }) {
  return <article className="contact-channel surface-glass"><span className="contact-channel-icon">{brand ? <BrandIcon brand={brand}/> : lead}</span><span className="contact-channel-copy"><b>{title}</b><small>{value}</small></span><div className="contact-channel-actions"><Button href={href} target={external ? '_blank' : undefined} variant="primary" size="sm">{action}</Button>{copyValue && <CopyControl value={copyValue} label={title}/>}</div></article>
}

function ContactBriefForm() {
  const [projectType, setProjectType] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const body = String(form.get('message') ?? '').trim()
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || body.length < 8) { setError('Add your name, a valid email address, and a short project message.'); return }
    setError('')
    const content = `Hi James,\n\n${body}\n\nProject type: ${projectType || 'Not specified'}\n\nMy name: ${name}\nMy email: ${email}`
    setMessage(content)
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Let's collaborate: ${projectType || 'project enquiry'}`)}&body=${encodeURIComponent(content)}`
  }
  const copyMessage = () => { if (!message) return; navigator.clipboard.writeText(message).then(() => { setCopied(true); window.dispatchEvent(new CustomEvent('jb:toast', { detail: 'Copied' })) }).catch(() => setError('Clipboard access is unavailable. You can select and copy the message from the form.')) }
  return <form className="contact-brief-form surface-solid" onSubmit={onSubmit}>
    <span className="eyebrow">SEND A PROJECT BRIEF</span><h2>Tell me what you’re working on.</h2>
    <label className="form-field"><span className="form-label">Your name</span><input name="name" autoComplete="name" required minLength={2}/></label>
    <label className="form-field"><span className="form-label">Your email</span><input name="email" type="email" autoComplete="email" required/></label>
    <fieldset className="project-type-field"><legend>What do you need help with?</legend><div>{['API', 'Database', 'Web app', 'Serverless', 'Not sure'].map((type) => <button key={type} type="button" aria-pressed={projectType === type} onClick={() => setProjectType(type)}>{type}</button>)}</div></fieldset>
    <label className="form-field"><span className="form-label">Project message</span><textarea name="message" rows={4} required minLength={8} placeholder="A few sentences about the problem and the outcome you need."/></label>
    <div className="contact-form-actions"><Button type="submit" leadingIcon={<Mail size={16}/>}>Open email app</Button>{message && <Button type="button" variant="outline" leadingIcon={<Copy size={15}/>} onClick={copyMessage}>{copied ? 'Copied' : 'Copy message'}</Button>}</div>
    <p className="form-hint">Opens your email app with the details filled in. Nothing is sent from this website.</p>{error && <p role="alert" className="form-error">{error}</p>}
  </form>
}

export default function Contact() {
  return <main className="page-main"><section className="page-hero container contact-hero"><span className="eyebrow">CONTACT / COLLABORATION</span><h1>Have something worth <em>building?</em></h1><p>I’m open to backend engineering opportunities, internships, freelance work, and conversations with people building useful software.</p><span className="contact-location-line"><MapPin size={16}/>{profile.location} · EAT</span></section>
    <section className="container contact-layout"><div className="contact-channels" aria-label="Contact channels">
      <ContactCard brand="phone" title="Phone" value={profile.phone} href={profile.phoneLink} action="Call" copyValue={profile.phone}/>
      <ContactCard brand="gmail" title="Email" value={profile.email} href={mailto} action="Send email" copyValue={profile.email}/>
      <ContactCard brand="whatsapp" title="WhatsApp" value="Message me directly" href={whatsapp} action="Message" external/>
      <ContactCard brand="linkedin" title="LinkedIn" value="Connect with me professionally" href={profile.linkedin} action="Connect" external/>
      <ContactCard brand="github" title="GitHub" value={profile.githubName} href={profile.github} action="View profile" external/>
      <ContactCard title="Resume" value="Download my current CV" href={profile.cv} action="Download CV" lead={<FileText size={22}/>}/>
    </div><ContactBriefForm/></section>
    <SectionDivider variant="blob"/><section className="section feedback-section" id="feedback"><div className="container"><ReviewsPanel/><div className="feedback-layout"><div><span className="eyebrow">CLIENT FEEDBACK</span><h2>Share your experience.</h2><p>Feedback is published only with permission and after moderation.</p></div>{feedbackConfigured ? <FeedbackForm/> : <aside className="feedback-config-note">Feedback submissions are coming soon while the secure service is configured. Nothing is being collected yet.</aside>}</div></div></section>
  </main>
}
