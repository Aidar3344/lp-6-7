const stroke = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' }

export function ArrowRightIcon({ size = 20, ...props }) {
  return (
    <svg width={size} height={size * 0.6} viewBox="0 0 20 12" {...stroke} strokeWidth={1.8} {...props}>
      <path d="M1 6h17M13 1l5 5-5 5" />
    </svg>
  )
}

export function ArrowLeftIcon({ size = 20, ...props }) {
  return (
    <svg width={size} height={size * 0.6} viewBox="0 0 20 12" {...stroke} strokeWidth={1.8} {...props}>
      <path d="M19 6H2M7 1 2 6l5 5" />
    </svg>
  )
}

export function ChevronRightIcon(props) {
  return (
    <svg width="8" height="13" viewBox="0 0 8 13" {...stroke} strokeWidth={2} {...props}>
      <path d="m1.5 1.5 5 5-5 5" />
    </svg>
  )
}

export function ChevronDownIcon(props) {
  return (
    <svg width="13" height="8" viewBox="0 0 13 8" {...stroke} strokeWidth={1.6} {...props}>
      <path d="m1.5 1.5 5 5 5-5" />
    </svg>
  )
}

export function PlayIcon(props) {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" {...props}>
      <path d="M1 1.5v11a1 1 0 0 0 1.5.86l9-5.5a1 1 0 0 0 0-1.72l-9-5.5A1 1 0 0 0 1 1.5Z" />
    </svg>
  )
}

/* Solid feature icons, 24x24 */
export function GridIcon(props) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <rect x="2" y="2" width="9" height="9" rx="2.2" />
      <rect x="13" y="2" width="9" height="9" rx="2.2" />
      <rect x="2" y="13" width="9" height="9" rx="2.2" />
      <rect x="13" y="13" width="9" height="9" rx="2.2" />
    </svg>
  )
}

export function LayersIcon(props) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 1.5 1.5 7 12 12.5 22.5 7 12 1.5Z" />
      <path d="m3.6 10.6-2.1 1.1L12 17.2l10.5-5.5-2.1-1.1L12 15 3.6 10.6Z" />
      <path d="m3.6 15.3-2.1 1.1L12 22l10.5-5.6-2.1-1.1L12 19.7l-8.4-4.4Z" />
    </svg>
  )
}

export function HeartIcon(props) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 21.5S1.5 15.4 1.5 8.3A5.6 5.6 0 0 1 7.1 2.7c2 0 3.8 1 4.9 2.6a5.9 5.9 0 0 1 4.9-2.6 5.6 5.6 0 0 1 5.6 5.6c0 7.1-10.5 13.2-10.5 13.2Z" />
    </svg>
  )
}

export function StarIcon(props) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="m12 1.5 3.2 6.6 7.3 1-5.3 5.1 1.3 7.3L12 18l-6.5 3.5 1.3-7.3-5.3-5.1 7.3-1L12 1.5Z" />
    </svg>
  )
}

export function BoltIcon(props) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14 1 4 13.5h6.5L9 23l11-13h-6.8L14 1Z" />
    </svg>
  )
}

export function ShieldIcon(props) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 1.5 3 4.8v6.3c0 5.6 3.8 10 9 11.4 5.2-1.4 9-5.8 9-11.4V4.8L12 1.5Z" />
    </svg>
  )
}

export function TagIcon(props) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h7.4c.4 0 .8.2 1.1.4l9.6 9.6a1.5 1.5 0 0 1 0 2.1l-7.5 7.5a1.5 1.5 0 0 1-2.1 0L2.4 12a1.5 1.5 0 0 1-.4-1.1V3.5ZM7.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fillRule="evenodd" />
    </svg>
  )
}

/* Social icons */
export function LinkedInIcon(props) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M2.5 8.5h4.2V22H2.5V8.5ZM4.6 2a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8ZM9.3 8.5h4v1.9c.6-1.1 2-2.2 4.1-2.2 4.3 0 5.1 2.8 5.1 6.5V22h-4.2v-6.5c0-1.6 0-3.6-2.2-3.6s-2.6 1.7-2.6 3.5V22H9.3V8.5Z" />
    </svg>
  )
}

export function GoogleIcon(props) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.2 10.2v4h5.6c-.5 2.4-2.7 4.3-5.6 4.3a6.5 6.5 0 0 1 0-13c1.6 0 3.1.6 4.2 1.6l3-3A10.6 10.6 0 0 0 12.2 1.3 10.7 10.7 0 1 0 22.6 12c0-.6 0-1.2-.2-1.8H12.2Z" />
    </svg>
  )
}

export function TwitterIcon(props) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23 5.1c-.8.4-1.7.6-2.6.7.9-.6 1.6-1.4 2-2.5-.9.5-1.9.9-2.9 1.1A4.5 4.5 0 0 0 11.8 8.5 12.8 12.8 0 0 1 2.5 3.8a4.5 4.5 0 0 0 1.4 6 4.4 4.4 0 0 1-2-.6v.1c0 2.2 1.5 4 3.6 4.4-.7.2-1.4.2-2 .1.6 1.8 2.2 3.1 4.2 3.1A9 9 0 0 1 1 18.8 12.8 12.8 0 0 0 7.9 21c8.3 0 12.8-6.9 12.8-12.8v-.6c.9-.7 1.7-1.5 2.3-2.5z" />
    </svg>
  )
}
