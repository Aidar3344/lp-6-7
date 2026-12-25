import Container from './Container'
import Button from './Button'
import LogoRow from './LogoRow'

/** Headline + text + CTA on the left, photo on the right (home pages). */
export default function HeroSplit({ title, text, action, secondaryText, logos = [], image, dark = false }) {
  return (
    <section className={dark ? 'bg-forest text-white' : 'bg-white text-heading'}>
      <Container size="lg" className="flex flex-col gap-12 pt-16 pb-20 lg:flex-row lg:items-start lg:justify-between lg:pt-[145px] lg:pb-[140px]">
        <div className="max-w-[620px]">
          <h1 className="text-[44px] leading-[1.12] font-bold tracking-[-0.02em] md:text-[64px] md:leading-[72px]">{title}</h1>
          <p className="mt-[30px] max-w-[470px] text-xl leading-[30px]">{text}</p>
          <div className="mt-10 flex flex-wrap items-center gap-[22px]">
            <Button to={action.to}>{action.label}</Button>
            {secondaryText && <p className="max-w-[220px] text-sm leading-[26px]">{secondaryText}</p>}
          </div>
          {logos.length > 0 && <LogoRow logos={logos} dark={dark} className="mt-[82px] gap-5" />}
        </div>
        <img src={image} alt="" width={460} height={549} className="w-full max-w-[460px] self-center object-cover lg:self-start" />
      </Container>
    </section>
  )
}
