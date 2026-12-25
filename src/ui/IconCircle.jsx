/** Round lavender badge for an icon. */
export default function IconCircle({ size = 54, className = 'bg-lavender text-brand', children }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${className}`}
      style={{ width: size, height: size }}
    >
      {children}
    </span>
  )
}
