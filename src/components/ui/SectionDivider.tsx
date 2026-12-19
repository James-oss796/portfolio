type Variant = 'rule' | 'hairline' | 'dashed' | 'fade' | 'wave' | 'blob'

export default function SectionDivider({ variant, label }: { variant: Variant; label?: string }) {
  if (variant === 'rule') return <div className="section-divider section-divider-rule" aria-hidden="true">{label}</div>
  if (variant === 'hairline' || variant === 'dashed' || variant === 'fade') return <div className={`section-divider section-divider-${variant}`} aria-hidden="true"/>
  return <div className={`section-divider section-divider-${variant}`} aria-hidden="true"><svg viewBox="0 0 1200 36" preserveAspectRatio="none">{variant === 'wave' ? <path d="M0 10C170 32 330 3 500 14S850 35 1200 9V36H0Z"/> : <path d="M14 18C14 5 32 1 44 8C58 0 77 4 80 17C85 31 68 36 51 29C33 36 14 31 14 18Z"/>}</svg></div>
}
