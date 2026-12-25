/**
 * A row of partner logos. Logos are transparent PNGs, so the same files work on
 * light and dark backgrounds (`dark` turns them light grey).
 */
export default function LogoRow({ logos = [], dark = false, className = 'gap-6' }) {
  return (
    <ul className={`flex flex-wrap items-center ${className}`}>
      {logos.map((logo) => (
        <li key={logo.name}>
          <img
            src={logo.src}
            alt={logo.name}
            style={{ height: logo.height }}
            className={`w-auto ${dark ? 'opacity-75 brightness-0 invert' : ''}`}
          />
        </li>
      ))}
    </ul>
  )
}
