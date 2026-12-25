import Container from '../ui/Container'
import HeroSplit from '../ui/HeroSplit'
import IconFeature from '../ui/IconFeature'
import IconCircle from '../ui/IconCircle'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import BenefitsGrid from '../ui/BenefitsGrid'
import SuccessStory from '../ui/SuccessStory'
import ProcessSteps from '../ui/ProcessSteps'
import CTASection from '../ui/CTASection'
import { GridIcon, StarIcon, LayersIcon } from '../ui/Icons'
import { hero, benefits, successStories, processSteps, cta, partnerLogos } from '../data/site'

const highlights = [
  { Icon: GridIcon, title: 'First Benefit' },
  { Icon: StarIcon, title: 'Second Benefit' },
  { Icon: LayersIcon, title: 'Third Benefit' },
]

export default function HomePage() {
  return (
    <>
      <HeroSplit {...hero} />

      <section className="pb-[150px] lg:pt-[125px]">
        <Container className="flex flex-col gap-14 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-[55px] pt-[15px]">
            {highlights.map(({ Icon, title }) => (
              <IconFeature
                key={title}
                layout="inline"
                icon={
                  <IconCircle>
                    <Icon width={18} height={18} />
                  </IconCircle>
                }
                title={title}
                text="Gorgeous, high-quality design system for mobile, tablet & desktop devices a few"
                textClass="mt-2 max-w-[310px] text-base leading-[26px]"
              />
            ))}
          </div>
          <div className="max-w-[540px]">
            <SectionHeading size="md" className="md:text-[50px] md:leading-[62px]">
              Headline of Modern and Digital Lending Platform Seconds
            </SectionHeading>
            <p className="mt-6 max-w-[440px] text-lg leading-7">
              Nowadays, it isn’t uncommon to see lenders rapidly adopting a digital lending strategy
            </p>
            <Button to="/features" className="mt-8">
              Learn More About
            </Button>
          </div>
        </Container>
      </section>

      <BenefitsGrid {...benefits} className="pt-[115px] pb-[250px]" />
      <SuccessStory stories={successStories} />
      <ProcessSteps title="The process we follow" steps={processSteps} className="pt-[174px] pb-[63px]" />
      <CTASection {...cta} logos={partnerLogos} />
    </>
  )
}
