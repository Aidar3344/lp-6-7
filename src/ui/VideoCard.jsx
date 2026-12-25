/** Photo with a dark overlay and a caption in the bottom-left corner. */
export default function VideoCard({ image, caption, className = '' }) {
  return (
    <figure className={`relative aspect-[4/5] w-full max-w-[400px] overflow-hidden ${className}`}>
      <img src={image} alt="" className="absolute inset-0 size-full object-cover object-top" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
      <figcaption className="absolute bottom-[34px] left-[30px] max-w-[200px] text-xl leading-[30px] text-white">{caption}</figcaption>
    </figure>
  )
}
