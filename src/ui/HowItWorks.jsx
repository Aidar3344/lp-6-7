import Container from './Container'
import SectionHeading from './SectionHeading'

/** Centered heading with illustrated steps. */
export default function HowItWorks({ title, steps = [], className = 'pt-[150px] pb-[90px]' }) {
  return (
    <section className={`bg-white text-center ${className}`}>
      <Container>
        <SectionHeading size="md">{title}</SectionHeading>
        <ol className="mt-[52px] grid gap-12 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.title} className="flex flex-col items-center">
              <img src={step.image} alt="" className="h-[157px] w-auto object-contain" />
              <h3 className="mt-[22px] text-2xl font-bold tracking-[-0.01em]">{step.title}</h3>
              <p className="mt-2 text-base">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
