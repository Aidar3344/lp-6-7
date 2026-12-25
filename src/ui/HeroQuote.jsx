import Container from './Container'
import Button from './Button'

const themes = {
  dark: 'bg-forest text-white',
  lavender: 'bg-lavender text-heading',
}

/** Big headline with an italic quote, its author, and a CTA. */
export default function HeroQuote({ title, quote, author, action, theme = 'dark', className = 'pt-[130px] pb-[100px]' }) {
  return (
    <section className={themes[theme]}>
      <Container size="lg" className={`px-5 xl:px-[31px] ${className}`}>
        <h1 className="max-w-[940px] text-[44px] leading-[1.12] font-bold tracking-[-0.02em] md:text-[64px] md:leading-[72px]">
          {title}
        </h1>
        <p className="mt-[38px] max-w-[900px] text-[22px] leading-[34px] tracking-[0.015em] italic">{quote}</p>
        <div className="mt-6 flex items-center gap-6">
          <img src={author.avatar} alt={author.name} width={88} height={88} className="size-[88px] rounded-full object-cover" />
          <div>
            <p className="text-lg font-medium">{author.name}</p>
            <p className="mt-2 text-sm">{author.role}</p>
          </div>
        </div>
        <Button to={action.to} className="mt-9">
          {action.label}
        </Button>
      </Container>
    </section>
  )
}
