import PlayButton from './PlayButton'

/** Lavender box with a centred play button (video slot without a poster). */
export default function MediaPlaceholder({ onPlay, className = '' }) {
  return (
    <div className={`flex aspect-[53/35] w-full max-w-[530px] items-center justify-center bg-lavender ${className}`}>
      <PlayButton onClick={onPlay} size={66} className="border-brand text-brand" />
    </div>
  )
}
