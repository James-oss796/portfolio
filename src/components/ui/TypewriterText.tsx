import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

export default function TypewriterText({ roles }: { roles: string[] }) {
  const list = roles.length ? roles : ['Backend Software Engineer']
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [value, setValue] = useState(list[0])
  const [deleting, setDeleting] = useState(false)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(() => typeof document === 'undefined' || !document.hidden)
  const role = list[index % list.length]

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    if (reduceMotion || paused || !visible) return
    let timeout = 0
    if (!deleting && value.length < role.length) timeout = window.setTimeout(() => setValue(role.slice(0, value.length + 1)), 55)
    else if (!deleting) timeout = window.setTimeout(() => setDeleting(true), 1600)
    else if (value.length > 0) timeout = window.setTimeout(() => setValue(value.slice(0, -1)), 30)
    else timeout = window.setTimeout(() => { setIndex((current) => (current + 1) % list.length); setDeleting(false) }, 350)
    return () => window.clearTimeout(timeout)
  }, [deleting, list.length, paused, reduceMotion, role, value, visible])

  return <span className="typewriter-line" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}><span className="sr-only">{list.join('. ')}</span><span className="typewriter-animated" aria-hidden="true">{reduceMotion ? list[0] : value}<i className="typewriter-caret"/></span></span>
}
