import { Link } from 'react-router-dom'
import logo from '../assets/tweakful/logo.png'
import logoFooter from '../assets/tweakful/logo-footer.png'

export default function Logo({ variant = 'default' }) {
  const light = variant === 'light'
  return (
    <Link to="/" aria-label="Tweakful home" className="inline-block shrink-0">
      <img src={light ? logoFooter : logo} alt="Tweakful" width={light ? 109 : 169} height={light ? 22 : 41} />
    </Link>
  )
}
