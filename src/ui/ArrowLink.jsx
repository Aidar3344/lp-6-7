import { Link } from 'react-router-dom'
import { ArrowRightIcon, ChevronRightIcon } from './Icons'

/** Text link followed by an arrow ("Explore →") or chevron ("Open in Maps ›"). */
export default function ArrowLink({ to = '#', children, icon = 'arrow', className = 'text-sm text-brand', external = false }) {
  const Icon = icon === 'chevron' ? ChevronRightIcon : ArrowRightIcon
  const classes = `group inline-flex items-center gap-2.5 ${className}`
  const content = (
    <>
      {children}
      <Icon className="transition-transform group-hover:translate-x-1" />
    </>
  )
  if (external || to.startsWith('http') || to.startsWith('#'))
    return (
      <a href={to} className={classes} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {content}
      </a>
    )
  return <Link to={to} className={classes}>{content}</Link>
}
