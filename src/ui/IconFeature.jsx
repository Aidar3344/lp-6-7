/**
 * Icon + title + text.
 * layout="stack": icon above text (feature grids).
 * layout="inline": icon on the left (benefit lists).
 */
export default function IconFeature({ icon, title, text, layout = 'stack', dark = false, titleClass, textClass, className = '' }) {
  const color = dark ? 'text-white' : 'text-heading'
  if (layout === 'inline') {
    return (
      <div className={`flex items-start gap-6 ${color} ${className}`}>
        {icon}
        <div>
          <h3 className={titleClass ?? 'text-lg font-semibold'}>{title}</h3>
          <p className={textClass ?? 'mt-2 text-base leading-[26px]'}>{text}</p>
        </div>
      </div>
    )
  }
  return (
    <div className={`${color} ${className}`}>
      <div className="flex h-9 items-center">{icon}</div>
      <h3 className={titleClass ?? 'mt-4 text-xl font-semibold'}>{title}</h3>
      <p className={textClass ?? 'mt-2.5 text-base leading-[26px]'}>{text}</p>
    </div>
  )
}
