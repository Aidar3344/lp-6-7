import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Container from './Container'
import Logo from './Logo'
import Button from './Button'

export default function Header({ navItems = [], cta }) {
  const [open, setOpen] = useState(false)
  const linkClass = ({ isActive }) =>
    `text-base transition-colors hover:text-brand ${isActive ? 'text-brand' : 'text-heading'}`

  return (
    <header className="relative z-20 bg-white">
      <Container size="lg" className="flex h-20 items-center">
        <Logo />
        <nav className="ml-[52px] hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        {cta && (
          <Button to={cta.to} size="sm" className="ml-auto hidden sm:inline-flex">
            {cta.label}
          </Button>
        )}
        <button
          type="button"
          className="ml-4 inline-flex size-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="h-0.5 w-6 bg-heading" />
          <span className="h-0.5 w-6 bg-heading" />
          <span className="h-0.5 w-6 bg-heading" />
        </button>
      </Container>
      {open && (
        <nav className="border-t border-lavender bg-white lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-4 px-5 py-5">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className={linkClass} onClick={() => setOpen(false)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
