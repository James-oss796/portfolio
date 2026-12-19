import { LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'icon'
export type ButtonSize = 'sm' | 'md' | 'lg'
type Props = {
  children?: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  leadingIcon?: ReactNode
  iconOnly?: boolean
  ariaLabel?: string
  tooltip?: string
  loading?: boolean
  disabled?: boolean
  className?: string
  to?: string
  href?: string
  target?: string
  rel?: string
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  onClick?: MouseEventHandler<HTMLElement>
  download?: boolean | string
}

export default function Button({ children, variant = 'primary', size = 'md', leadingIcon, iconOnly = false, ariaLabel, tooltip, loading = false, disabled = false, className = '', to, href, target, rel, type = 'button', onClick, download }: Props) {
  const classes = ['button', `button-${variant}`, `button-${size}`, iconOnly ? 'button-icon-only' : '', loading ? 'button-loading' : '', className].filter(Boolean).join(' ')
  const label = ariaLabel ?? (typeof children === 'string' ? children : undefined)
  const externalRel = target === '_blank' ? 'noopener noreferrer' : rel
  const content = <>{loading ? <LoaderCircle className="button-spinner" size={16} aria-hidden="true"/> : leadingIcon && <span className="button-leading-icon" aria-hidden="true">{leadingIcon}</span>}{!iconOnly && children}{tooltip && <span className="button-tooltip" role="tooltip">{tooltip}</span>}</>
  const guard: MouseEventHandler<HTMLElement> = (event) => { if (disabled || loading) { event.preventDefault(); return } onClick?.(event) }
  if (to) return <Link to={to} className={classes} aria-label={label} aria-disabled={disabled || loading || undefined} aria-busy={loading || undefined} title={tooltip} onClick={guard} onKeyDown={(event) => { if ((disabled || loading) && (event.key === 'Enter' || event.key === ' ')) event.preventDefault() }}>{content}</Link>
  if (href) return <a href={href} className={classes} target={target} rel={externalRel} download={download} aria-label={label} aria-disabled={disabled || loading || undefined} aria-busy={loading || undefined} title={tooltip} onClick={guard}>{content}{target === '_blank' && <span className="sr-only"> (opens in new tab)</span>}</a>
  return <button type={type} className={classes} aria-label={iconOnly ? label : undefined} title={tooltip} disabled={disabled || loading} aria-busy={loading || undefined} onClick={guard as MouseEventHandler<HTMLButtonElement>}>{content}</button>
}
