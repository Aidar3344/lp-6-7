import { PlayIcon } from './Icons'

/** Outlined round play button, with an optional label beside it. */
export default function PlayButton({ label, onClick, size = 48, className = 'border-heading text-heading' }) {
  return (
    <button type="button" onClick={onClick} className="group inline-flex items-center gap-[15px] text-lg font-medium">
      <span
        className={`inline-flex items-center justify-center rounded-full border-2 transition-transform group-hover:scale-105 ${className}`}
        style={{ width: size, height: size }}
      >
        <PlayIcon className="ml-0.5" />
      </span>
      {label && <span className="text-heading">{label}</span>}
      {!label && <span className="sr-only">Play video</span>}
    </button>
  )
}
