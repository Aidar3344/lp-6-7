import Container from './Container'
import Button from './Button'
import LogoRow from './LogoRow'

/** Closing call to action, optionally followed by a divider and a logo strip. */
export default function CTASection({ title, text, action, logos = [], dark = false }) {
  return (
    <section className={dark ? 'bg-forest text-white' : 'bg-lavender text-heading'}>
      <Container className={`pt-[110px] text-center ${logos.length ? 'pb-[100px]' : 'pb-[124px]'}`}>
        <h2 className="mx-auto max-w-[860px] text-[36px] leading-[1.2] font-bold tracking-[-0.02em] md:text-[52px] md:leading-[62px]">
          {title}
        </h2>
        <p className="mx-auto mt-[30px] max-w-[830px] text-lg leading-7">{text}</p>
        <Button to={action.to} className="mt-[50px]">
          {action.label}
        </Button>
        {logos.length > 0 && (
          <>
            <hr className={`mt-11 border-t-2 ${dark ? 'border-white/80' : 'border-[#b4b4b4]'}`} />
            <LogoRow logos={logos} dark={dark} className="mt-[50px] justify-center gap-x-7 gap-y-6" />
          </>
        )}
      </Container>
    </section>
  )
}
