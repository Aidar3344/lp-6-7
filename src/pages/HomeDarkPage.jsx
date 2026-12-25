import Container from '../ui/Container'
import HeroSplit from '../ui/HeroSplit'
import SectionHeading from '../ui/SectionHeading'
import NumberStat from '../ui/NumberStat'
import MediaPlaceholder from '../ui/MediaPlaceholder'
import IconFeature from '../ui/IconFeature'
import SuccessStory from '../ui/SuccessStory'
import ProcessSteps from '../ui/ProcessSteps'
import CTASection from '../ui/CTASection'
import { StarIcon, BoltIcon, TagIcon, GridIcon, HeartIcon, ShieldIcon } from '../ui/Icons'
import { hero, successStories, processSteps, cta, partnerLogos, featureText } from '../data/site'

const features = [
  { Icon: StarIcon, title: 'First Feature' },
  { Icon: BoltIcon, title: 'Second Feature' },
  { Icon: TagIcon, title: 'Third Feature' },
  { Icon: GridIcon, title: 'Fourth Feature' },
  { Icon: HeartIcon, title: 'Fifth Feature' },
  { Icon: ShieldIcon, title: 'Sixth Feature' },
]

export default function HomeDarkPage() {
  return (
    <div className="bg-forest text-white">
      <HeroSplit {...hero} dark />

      <section className="pb-[150px] lg:pt-[110px]">
        <Container size="lg" className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between xl:pl-[7px]">
          <div className="max-w-[540px]">
            <SectionHeading size="md" dark>
              Headline Sample
            </SectionHeading>
            <p className="mt-3 text-xl leading-[30px]">
              Nowadays, it isn’t uncommon to see lenders rapidly adopting a digital lending strategy to streamline the lending
              process Gorgeous, high-quality design system for mobile, tablet & desktop devices a few reasons digital
            </p>
            <div className="mt-[42px] flex flex-wrap gap-x-[95px] gap-y-8">
              <NumberStat value="18" suffix="k" text="Gorgeous, high-quality design system for mobile, tablet & desktop devices" dark />
              <NumberStat value="92" suffix="%" text="Gorgeous, high-quality design system for mobile, tablet & desktop devices" dark />
            </div>
          </div>
          <MediaPlaceholder className="lg:mt-[-10px]" />
        </Container>
      </section>

      <section className="pt-[80px] pb-[200px]">
        <Container size="sm">
          <SectionHeading dark className="max-w-[500px] md:text-[52px] md:leading-[62px] lg:-ml-[27px]">
            Headline of Modern and Digital Platform
          </SectionHeading>
          <div className="mt-[62px] grid max-w-[800px] gap-x-[30px] gap-y-[80px] sm:grid-cols-2 md:grid-cols-3 lg:-ml-[27px]">
            {features.map(({ Icon, title }) => (
              <IconFeature
                key={title}
                dark
                icon={<Icon width={32} height={32} />}
                title={title}
                text={featureText}
                titleClass="mt-[18px] text-xl font-medium"
                textClass="mt-2.5 max-w-[230px] text-base leading-[26px]"
              />
            ))}
          </div>
        </Container>
      </section>

      <SuccessStory stories={successStories} className="text-heading" />
      <ProcessSteps title="Our approach to reach your business goals" steps={processSteps} variant="icons" dark className="pt-[190px] pb-[70px]" />
      <CTASection {...cta} logos={partnerLogos} dark />
    </div>
  )
}
