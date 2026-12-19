export type FeedbackSubmission = {
  rating: number
  name: string
  company?: string
  role?: string
  project: string
  comments: string
  displayPermission: boolean
  website?: string
}

export async function submitFeedback(input: FeedbackSubmission): Promise<void> {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) throw new Error('Feedback is not configured yet. Please email James directly.')
  const response = await fetch(`${url.replace(/\/$/, '')}/functions/v1/submit-feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify(input),
  })
  if (!response.ok) {
    const result: unknown = await response.json().catch(() => null)
    const message = typeof result === 'object' && result !== null && 'error' in result && typeof result.error === 'string' ? result.error : 'Your feedback could not be submitted. Please try again later.'
    throw new Error(message)
  }
}
