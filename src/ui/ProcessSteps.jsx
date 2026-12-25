import Container from './Container'
import SectionHeading from './SectionHeading'

/** Dashed line between steps: straight, or a wave for the icon variant. */
function Connector({ variant, flip }) {
  if (variant === 'icons') {
    return (
      <svg className="pointer-events-none absolute top-[10px] left-[86px] hidden h-[50px] w-[176px] lg:block" viewBox="0 0 176 50" fill="none">
        <path
          d={flip ? 'M2 12C60 2 120 2 174 36' : 'M2 40C60 50 130 44 174 20'}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
      </svg>
    )
  }
  return <svg className="absolute top-[11px] left-[48px] hidden h-0.5 w-[184px] lg:block" viewBox="0 0 184 2" preserveAspectRatio="none">
      <line x1="0" y1="1" x2="184" y2="1" stroke="#a5aeea" strokeWidth="1.5" strokeDasharray="3 4" />
    </svg>
}

/**
 * Numbered process.
 * variant="dots": blue dots joined by a dotted line.
 * variant="icons": round icon images joined by dashed waves (dark sections).
 */
export default function ProcessSteps({ title, steps = [], variant = 'dots', dark = false, className = 'py-[150px]' }) {
  return (
    <section className={`${dark ? 'bg-forest text-white' : 'bg-white text-heading'} ${className}`}>
      <Container>
        <SectionHeading size="md" dark={dark} className="max-w-[560px]">
          {title}
        </SectionHeading>
        <ol className={`grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[30px] ${variant === 'icons' ? 'mt-[70px]' : 'mt-[58px]'}`}>
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              {variant === 'icons' ? (
                <img src={step.icon} alt="" width={72} height={72} className="size-[72px] rounded-full" />
              ) : (
                <span className="block size-6 rounded-full bg-brand" />
              )}
              {i < steps.length - 1 && <Connector variant={variant} flip={i % 2 === 1} />}
              <h3 className={`text-2xl font-bold tracking-[-0.01em] ${variant === 'icons' ? 'mt-6' : 'mt-[18px]'}`}>{step.title}</h3>
              <p className="mt-2 max-w-[255px] text-base leading-[26px]">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
