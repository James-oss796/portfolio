import { useState } from 'react'
import type { FormEvent } from 'react'
import { Send, Star } from 'lucide-react'
import { projects } from '../../data/content'
import { submitFeedback } from '../../lib/feedback'

const configured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY)

export default function FeedbackForm() {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!configured || busy) return
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    setBusy(true); setError(''); setMessage('')
    try {
      await submitFeedback({ rating, name: String(form.get('name') ?? '').trim(), company: String(form.get('company') ?? '').trim() || undefined, role: String(form.get('role') ?? '').trim() || undefined, project: String(form.get('project') ?? ''), comments: String(form.get('comments') ?? '').trim(), displayPermission: form.get('permission') === 'on', website: String(form.get('website') ?? '') })
      formElement.reset(); setRating(0); setMessage('Thank you. Your feedback has been received and will be reviewed before publication.')
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'Your feedback could not be submitted.') }
    finally { setBusy(false) }
  }

  return <form className="feedback-form" onSubmit={onSubmit}>
    <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label>
    <div className="form-field"><span className="form-label" id="rating-label">Your rating</span><div className="rating-picker" role="group" aria-labelledby="rating-label" onMouseLeave={() => setHover(0)}>{[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" className={(hover || rating) >= value ? 'star-selected' : ''} aria-label={`${value} star${value > 1 ? 's' : ''}`} aria-pressed={rating === value} onMouseEnter={() => setHover(value)} onFocus={() => setHover(value)} onBlur={() => setHover(0)} onClick={() => setRating(value)}><Star size={22} fill={(hover || rating) >= value ? 'currentColor' : 'none'}/></button>)}</div></div>
    <div className="form-grid"><label className="form-field"><span className="form-label">Your name</span><input name="name" required minLength={2} maxLength={80} autoComplete="name"/></label><label className="form-field"><span className="form-label">Project or service</span><select name="project" required defaultValue=""><option value="" disabled>Select one</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}<option value="other">Other work</option></select></label><label className="form-field"><span className="form-label">Company or organisation <small>Optional</small></span><input name="company" maxLength={100} autoComplete="organization"/></label><label className="form-field"><span className="form-label">Your role <small>Optional</small></span><input name="role" maxLength={100} autoComplete="organization-title"/></label></div>
    <label className="form-field"><span className="form-label">Your feedback</span><textarea name="comments" required minLength={12} maxLength={1500} rows={5} placeholder="Share what it was like working together."/></label>
    <label className="permission-check"><input name="permission" type="checkbox"/><span>I give permission for my name, rating, role, organisation, and feedback to appear publicly after moderation. If unchecked, only the rating and feedback will be considered for private review.</span></label>
    {configured ? <button className="button button-primary" type="submit" disabled={busy || rating < 1}>{busy ? 'Submitting…' : <>Submit for review <Send size={15}/></>}</button> : <p className="feedback-config-note">Online submissions are not configured yet. This form will become active when the secure feedback service is connected.</p>}
    {message && <p className="form-success" role="status">{message}</p>}{error && <p className="form-error" role="alert">{error}</p>}
  </form>
}
