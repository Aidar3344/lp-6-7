import { useState } from 'react'
import Container from './Container'
import CircleButton from './CircleButton'
import TeamCard from './TeamCard'

/** "Meet Our Leadership": label, heading and arrows that page through members. */
export default function TeamCarousel({ eyebrow, title, members = [], perPage = 3, className = 'py-[150px]' }) {
  const [start, setStart] = useState(0)
  const maxStart = Math.max(0, members.length - perPage)
  const visible = members.slice(start, start + perPage)

  return (
    <section className={`bg-white ${className}`}>
      <Container size="sm" className="xl:px-1.5">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[560px]">
            <p className="text-xl text-brand">{eyebrow}</p>
            <h2 className="mt-[18px] text-[30px] leading-[1.3] font-bold tracking-[-0.02em] text-heading md:text-[36px] md:leading-[52px]">
              {title}
            </h2>
          </div>
          <div className="flex gap-4 md:mb-[-4px]">
            <CircleButton direction="prev" onClick={() => setStart((s) => Math.max(0, s - 1))} disabled={start === 0} />
            <CircleButton direction="next" onClick={() => setStart((s) => Math.min(maxStart, s + 1))} disabled={start === maxStart} />
          </div>
        </div>
        <div className="mt-[50px] grid gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((m) => (
            <TeamCard key={m.id} {...m} aspect="aspect-[350/380]" />
          ))}
        </div>
      </Container>
    </section>
  )
}
