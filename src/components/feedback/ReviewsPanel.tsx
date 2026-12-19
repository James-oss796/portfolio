import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'

type Review = { id: string; rating: number; reviewer_name: string; organisation: string | null; reviewer_role: string | null; project: string; comments: string; created_at: string }
const projects: Record<string, string> = { 'order-processing-system': 'Order Processing System', gwenbooks: 'GwenBooks', koditrack: 'KodiTrack', pesachain: 'PesaChain', other: 'Other work' }
const configured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY)

export default function ReviewsPanel() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loaded, setLoaded] = useState(!configured)
  useEffect(() => {
    const url = import.meta.env.VITE_SUPABASE_URL
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY
    if (!url || !key) return
    const controller = new AbortController()
    fetch(`${url.replace(/\/$/, '')}/rest/v1/public_feedback?select=id,rating,reviewer_name,organisation,reviewer_role,project,comments,created_at&order=created_at.desc`, { headers: { apikey: key, Authorization: `Bearer ${key}` }, signal: controller.signal })
      .then(async (response) => { if (!response.ok) throw new Error('Review service unavailable'); const result: unknown = await response.json(); if (!Array.isArray(result)) throw new Error('Invalid review response'); return result.filter((item): item is Review => typeof item === 'object' && item !== null && 'id' in item && 'rating' in item && 'reviewer_name' in item && 'comments' in item && typeof item.id === 'string' && typeof item.rating === 'number' && typeof item.reviewer_name === 'string' && typeof item.comments === 'string') })
      .then(setReviews).catch(() => undefined).finally(() => setLoaded(true))
    return () => controller.abort()
  }, [])
  const average = reviews.length ? reviews.reduce((total, review) => total + review.rating, 0) / reviews.length : 0
  return <section className="reviews-panel" aria-labelledby="reviews-heading"><div className="reviews-heading"><div><span className="eyebrow">CLIENT REVIEWS</span><h2 id="reviews-heading">Feedback from the work.</h2></div>{reviews.length > 0 && <div className="review-average"><b>{average.toFixed(1)}</b><span>{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={13} fill={star <= Math.round(average) ? 'currentColor' : 'none'}/>)}</span><small>{reviews.length} approved {reviews.length === 1 ? 'review' : 'reviews'}</small></div>}</div>
    {reviews.length ? <><div className="rating-distribution">{[5, 4, 3, 2, 1].map((star) => { const count = reviews.filter((review) => review.rating === star).length; return <div key={star}><span>{star} <Star size={11} fill="currentColor"/></span><i><b style={{ width: `${count / reviews.length * 100}%` }}/></i><small>{count}</small></div> })}</div><div className="review-grid">{reviews.map((review) => <article className="review-card" key={review.id}><span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, i) => <Star key={i} size={13} fill="currentColor"/>)}</span><p>“{review.comments}”</p><b>{review.reviewer_name}</b><small>{[review.reviewer_role, review.organisation].filter(Boolean).join(' · ') || projects[review.project] || 'Client'}{(review.reviewer_role || review.organisation) && ` · ${projects[review.project] || 'Client'}`}</small></article>)}</div></> : <div className="feedback-empty">{loaded ? 'No approved client reviews have been published yet.' : 'Loading approved reviews…'}</div>}</section>
}
