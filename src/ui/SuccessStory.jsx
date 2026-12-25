import { useState } from 'react'
import Container from './Container'
import ArrowLink from './ArrowLink'

/** Lavender card with a quote slider; the dots switch between `stories`. */
export default function SuccessStory({ title = 'Success Story', stories = [], className = '' }) {
  const [index, setIndex] = useState(0)
  const story = stories[index]
  if (!story) return null

  return (
    <section className={className}>
      <Container>
        <div className="flex flex-col gap-10 bg-lavender pt-16 pb-16 pl-6 lg:flex-row lg:justify-between lg:pt-[118px] lg:pb-[160px] lg:pl-[95px]">
          <div className="pr-6 lg:max-w-[560px] lg:pr-0">
            <h2 className="text-[32px] font-bold tracking-[-0.02em] md:text-[36px]">{title}</h2>
            <blockquote className="mt-6 text-[28px] leading-[1.3] tracking-normal text-heading md:text-[40px] md:leading-[52px]">
              {story.quote}
            </blockquote>
            <img src={story.logo} alt={story.company} width={106} height={36} className="mt-[22px]" />
            <ArrowLink to={story.link.to} className="mt-0.5 text-base text-brand">
              {story.link.label}
            </ArrowLink>
            <div className="mt-6 flex gap-1" role="tablist" aria-label="Stories">
              {stories.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Story ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`size-[5px] rounded-full transition-colors ${i === index ? 'bg-brand' : 'bg-[#b4b4b4]'}`}
                />
              ))}
            </div>
          </div>
          <img
            src={story.image}
            alt={story.person}
            width={380}
            height={420}
            className="w-full max-w-[380px] self-end object-cover lg:self-start"
          />
        </div>
      </Container>
    </section>
  )
}
