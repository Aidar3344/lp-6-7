import { ArrowLeftIcon, ArrowRightIcon } from './Icons'

/** Round prev/next button used by sliders. */
export default function CircleButton({ direction = 'next', onClick, disabled = false, className = 'text-heading' }) {
  const Icon = direction === 'prev' ? ArrowLeftIcon : ArrowRightIcon
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 'prev' ? 'Previous' : 'Next'}
      className={`inline-flex size-16 items-center justify-center rounded-full bg-lavender transition hover:brightness-95 disabled:opacity-60 ${className}`}
    >
      <Icon size={22} />
    </button>
  )
}
