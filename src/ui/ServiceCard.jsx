import ArrowLink from './ArrowLink'

export default function ServiceCard({ icon, title, text, link }) {
  return (
    <article className="flex flex-col bg-white px-8 pt-[41px] pb-[58px] text-heading">
      <img src={icon} alt="" className="h-[34px] w-auto self-start" />
      <h3 className="mt-[50px] text-[22px] leading-7 font-semibold">{title}</h3>
      <p className="mt-3 text-base leading-[26px]">{text}</p>
      <ArrowLink to={link.to} className="mt-[34px] self-start text-sm text-brand">
        {link.label}
      </ArrowLink>
    </article>
  )
}
