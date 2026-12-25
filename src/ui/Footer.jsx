import { Link } from 'react-router-dom'
import Container from './Container'
import Logo from './Logo'
import ArrowLink from './ArrowLink'

export default function Footer({ about, linkRows = [], tagline, copyright }) {
  return (
    <footer className="bg-forest text-white">
      <Container size="footer" className="pt-20 pb-[33px]">
        <Logo variant="light" />
        <div className="mt-[18px] flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-[430px]">
            <h3 className="text-lg font-medium">{about.title}</h3>
            <p className="mt-2 text-base leading-[26px]">{about.text}</p>
            <ArrowLink to={about.link.to} className="mt-5 text-base text-white">
              {about.link.label}
            </ArrowLink>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-8 pt-1 lg:items-end">
            {linkRows.map((row, i) => (
              <ul key={i} className="flex flex-wrap gap-x-7 gap-y-3 lg:justify-end">
                {row.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-base transition-opacity hover:opacity-70">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>
        <div className="mt-11 flex flex-col gap-4 border-t border-forest-line pt-[30px] text-sm leading-[22px] md:flex-row md:items-center md:justify-between">
          <p className="max-w-[400px]">{tagline}</p>
          <p>{copyright}</p>
        </div>
      </Container>
    </footer>
  )
}
