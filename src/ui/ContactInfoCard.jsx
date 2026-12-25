/** "Call us / Email us" box on the contact hero. */
export default function ContactInfoCard({ label, value, href, variant = 'filled' }) {
  const styles =
    variant === 'filled'
      ? 'bg-brand text-white hover:bg-brand-dark'
      : 'border border-brand bg-white text-brand hover:bg-lavender'
  return (
    <a href={href} className={`inline-flex min-w-[180px] flex-col justify-center px-5 py-[13px] transition-colors ${styles}`}>
      <span className="text-sm font-semibold">{label}</span>
      <span className="mt-1 text-base tracking-[0.02em]">{value}</span>
    </a>
  )
}
