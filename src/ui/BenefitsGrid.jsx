import Container from './Container'
import SectionHeading from './SectionHeading'
import IconFeature from './IconFeature'

/** "Benefits of working with us": heading + 2-column list with round icons. */
export default function BenefitsGrid({ title, items = [], className = 'py-[150px]' }) {
  return (
    <section className={`bg-white ${className}`}>
      <Container>
        <SectionHeading>{title}</SectionHeading>
        <div className="mt-8 grid gap-x-[30px] gap-y-10 md:grid-cols-2">
          {items.map((item) => (
            <IconFeature
              key={item.title}
              layout="inline"
              className="gap-10"
              icon={<img src={item.icon} alt="" width={72} height={72} className="size-[72px] rounded-full" />}
              title={item.title}
              text={item.text}
              titleClass="pt-0.5 text-[22px] leading-8 font-semibold"
              textClass="mt-2 max-w-[410px] text-base leading-[26px]"
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
