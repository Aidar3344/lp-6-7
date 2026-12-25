import { Link } from 'react-router-dom'
import { ArrowRightIcon } from './Icons'

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  outline: 'border border-brand text-brand hover:bg-brand hover:text-white',
  'outline-light': 'border border-white text-white hover:bg-white hover:text-forest',
}

const sizes = {
  sm: 'h-8 gap-2.5 px-5 text-sm',
  md: 'h-14 gap-3 px-[26px] text-base',
}

/** Renders a router <Link> when `to` is given, an <a> for `href`, otherwise a <button>. */
export default function Button({
  to,
  href,
  type = 'button',
  variant = 'primary',
  size = 'md',
  arrow = true,
  className = '',
  children,
  ...props
}) {
  const classes = `inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-colors ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      {children}
      {arrow && <ArrowRightIcon size={size === 'sm' ? 18 : 20} />}
    </>
  )

  if (to) return <Link to={to} className={classes} {...props}>{content}</Link>
  if (href) return <a href={href} className={classes} {...props}>{content}</a>
  return <button type={type} className={classes} {...props}>{content}</button>
}
