import Container from '../ui/Container'
import HeroQuote from '../ui/HeroQuote'
import StatsBand from '../ui/StatsBand'
import VideoCard from '../ui/VideoCard'
import SectionHeading from '../ui/SectionHeading'
import PlayButton from '../ui/PlayButton'
import IconFeature from '../ui/IconFeature'
import TeamCarousel from '../ui/TeamCarousel'
import SuccessStory from '../ui/SuccessStory'
import HowItWorks from '../ui/HowItWorks'
import CTASection from '../ui/CTASection'
import { GridIcon, LayersIcon, HeartIcon, StarIcon, BoltIcon, ShieldIcon } from '../ui/Icons'
import img from '../data/assets'
import { jesica, successStories, cta, partnerLogos, featureText } from '../data/site'

const stats = [
  { value: '5', label: 'Service Geographics' },
  { value: '30', label: 'Fortune 500 Clients' },
  { value: '300', label: 'Dedicated Members' },
  { value: '8', label: 'Years of Journey' },
]

const features = [
  { Icon: GridIcon, title: 'First Feature' },
  { Icon: LayersIcon, title: 'Second Feature' },
  { Icon: HeartIcon, title: 'Third Feature' },
  { Icon: StarIcon, title: 'Fourth Feature' },
  { Icon: BoltIcon, title: 'Fifth Feature' },
  { Icon: ShieldIcon, title: 'Sixth Feature' },
]

const leaders = [
  { id: 1, name: 'Samuel Willson', role: 'Digital Artist' },
  { id: 2, name: 'Angelina Hellhop', role: 'Digital Artist' },
  { id: 3, name: 'Kyle Generale', role: 'Digital Artist' },
  { id: 4, name: 'Joey Taylor', role: 'Digital Artist' },
  { id: 5, name: 'Samuel Willson', role: 'Product Designer' },
]

const steps = [
  { image: img['step-1'], title: 'Create your site', text: 'Create an account to get started.' },
  { image: img['step-2'], title: 'Add Contents', text: 'Add contents and pages to your site.' },
  { image: img['step-3'], title: 'Publish', text: 'Now publish to make your site live!' },
]

export default function FeaturesPage() {
  return (
    <>
      <HeroQuote
        theme="lavender"
        title="We Have Created A Big Library Of Illustrations With Custom Style And Action Types."
        quote="“E-commerce Illustration Pack collects different ways to do quick shopping, pay in a second, and get all those stuff you need. There are smart delivery and polite service in the scenes. Each of them is realized in cold and warm colors with”"
        author={jesica}
        action={{ label: 'Explore More About This', to: '/about' }}
      />

      <StatsBand title="Some count that matters" subtitle="Our achievement in the journey depicted in numbers" stats={stats} />

      <section className="pt-[190px] pb-[220px]">
        <Container size="lg" className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-[163px] xl:pl-[1px]">
          <VideoCard image={img['video-podcast']} caption="Video store with 10 samples on 20 min" />
          <div className="max-w-[640px] pt-1">
            <SectionHeading size="md" className="md:text-[50px] md:leading-[62px]">
              Headline of Modern and Digital Lending Platform In a Few Seconds for You
            </SectionHeading>
            <p className="mt-[26px] text-lg leading-[30px]">
              Nowadays, it isn’t uncommon to see lenders rapidly adopting a digital lending strategy to streamline the lending
              process Gorgeous, high-quality design system for mobile, tablet & a few reasons digital
            </p>
            <div className="mt-8">
              <PlayButton label="Play Tutorial" />
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container size="lg" className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="grid max-w-[600px] gap-x-[100px] gap-y-[70px] sm:grid-cols-2">
            {features.map(({ Icon, title }) => (
              <IconFeature
                key={title}
                icon={<Icon width={34} height={34} />}
                title={title}
                text={featureText}
                titleClass="mt-[18px] text-xl font-semibold"
                textClass="mt-2.5 max-w-[240px] text-base leading-[26px]"
              />
            ))}
          </div>
          <img src={img.building} alt="" width={500} height={627} className="w-full max-w-[500px] self-center object-cover lg:self-start" />
        </Container>
      </section>

      <TeamCarousel
        eyebrow="Meet Our Leadership"
        title="Nowadays, it isn’t uncommon to see lenders rapidly adopting a digital lending strategy to streamline"
        members={leaders}
        className="pt-[255px] pb-[150px]"
      />
      <SuccessStory stories={successStories} />
      <HowItWorks title="How it works" steps={steps} />
      <CTASection {...cta} logos={partnerLogos} />
    </>
  )
}
