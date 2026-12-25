import ArrowLink from './ArrowLink'

export default function OfficeCard({ image, title, address, mapUrl }) {
  return (
    <article className="overflow-hidden rounded-b-xl border border-[#f0f0f0]">
      <img src={image} alt={title} width={540} height={279} className="aspect-[540/279] w-full object-cover" />
      <div className="px-[30px] pt-[30px] pb-[29px]">
        <h3 className="text-[32px] leading-10 font-bold tracking-[-0.01em]">{title}</h3>
        <p className="mt-2 text-xl text-heading">{address}</p>
        <ArrowLink to={mapUrl} external icon="chevron" className="mt-6 gap-3.5 text-xl font-semibold text-brand">
          Open in Maps
        </ArrowLink>
      </div>
    </article>
  )
}
