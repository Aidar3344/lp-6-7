import Container from './Container'

/** Blue band: heading, subtitle and a row of numbers split by dividers. */
export default function StatsBand({ title, subtitle, stats = [] }) {
  return (
    <section className="bg-brand py-20 text-center text-white">
      <Container size="md">
        <h2 className="text-[32px] leading-tight font-bold tracking-[-0.02em] md:text-[40px]">{title}</h2>
        <p className="mt-3 text-lg">{subtitle}</p>
        <dl className="mt-14 grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className={`flex flex-col-reverse justify-center py-1 ${i > 0 ? 'md:border-l md:border-white/50' : ''}`}>
              <dt className="mt-2 text-lg">{stat.label}</dt>
              <dd className="text-[48px] leading-[56px] font-bold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
