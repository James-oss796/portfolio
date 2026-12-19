type LogoProps = { size?: 'sm' | 'md' | 'lg' }

export default function Logo({ size = 'md' }: LogoProps) {
  return <svg className={`jb-logo jb-logo-${size}`} viewBox="0 0 512 512" role="img" aria-hidden="true">
    <rect width="512" height="512" rx="112" fill="var(--logo-bg)"/>
    <g fill="none" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round">
      <path d="M214 134V316Q214 384 158 384Q128 384 108 362" stroke="var(--logo-j)"/>
      <path d="M286 134V384M286 134H346Q404 134 404 194Q404 256 346 256H286M346 256Q416 256 416 320Q416 384 346 384H286" stroke="var(--accent-primary)"/>
    </g>
  </svg>
}
