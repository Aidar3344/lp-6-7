import { useState } from 'react'
import Container from './Container'
import CircleButton from './CircleButton'

/** Photo + large quote with prev/next arrows. */
export default function Testimonial({ items = [], className = 'py-[150px]' }) {
  const [index, setIndex] = useState(0)
  const item = items[index]
  if (!item) return null
  const go = (step) => setIndex((i) => (i + step + items.length) % items.length)

  return (
    <section className={`bg-white ${className}`}>
      <Container className="flex items-center justify-between gap-6">
        <CircleButton direction="prev" onClick={() => go(-1)} className="hidden text-[#a5aeea] md:inline-flex" />
        <figure className="flex flex-col gap-8 md:flex-row md:gap-[30px] lg:w-[880px]">
          <img src={item.image} alt={item.name} width={350} height={405} className="w-full max-w-[350px] object-cover" />
          <div className="lg:max-w-[500px]">
            <blockquote className="text-[28px] leading-[1.3] tracking-normal text-heading md:text-[40px] md:leading-[52px]">{item.quote}</blockquote>
            <figcaption className="mt-[60px]">
              <img src={item.logo} alt={item.company} width={124} height={42} className="h-[38px] w-auto" />
              <p className="mt-1 text-[22px] font-semibold">{item.name}</p>
              <p className="mt-2 text-base text-gray-text">{item.role}</p>
            </figcaption>
          </div>
        </figure>
        <CircleButton direction="next" onClick={() => go(1)} className="hidden text-brand md:inline-flex" />
      </Container>
    </section>
  )
}
