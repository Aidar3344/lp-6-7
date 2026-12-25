import Container from '../ui/Container'
import HeroQuote from '../ui/HeroQuote'
import SectionHeading from '../ui/SectionHeading'
import ServiceCard from '../ui/ServiceCard'
import Button from '../ui/Button'
import BenefitsGrid from '../ui/BenefitsGrid'
import Testimonial from '../ui/Testimonial'
import TeamCard from '../ui/TeamCard'
import CTASection from '../ui/CTASection'
import img from '../data/assets'
import { jesica, benefits, clientLogos, cta } from '../data/site'

const serviceText = 'Lorem ipsum dolor amet, consectetur adipiscing elit. Mattis et sed nam sem tellus erat.'
const services = [
  'Mobile Application',
  'Web Application',
  'User Interface Design',
  'Strategy and Branding',
  'Performance Marketing',
  'Project Management',
].map((title, i) => ({ title, text: serviceText, icon: img[`icon-solution-${i + 1}`], link: { label: 'Explore', to: '/features' } }))

const testimonials = [
  {
    quote: 'There are smart delivery and polite service in the scenes. Each of them is realized in cold and warm colors with sky.',
    image: img['testimonial-woman'],
    logo: img['logitech-story'],
    company: 'Logitech',
    name: 'David Gillroy',
    role: 'Digital Artist at Digital Group',
  },
  {
    quote: 'Tweakful helped us launch faster than we thought possible. The design system just works on every device.',
    image: img['story-woman'],
    logo: img['logitech-story'],
    company: 'Logitech',
    name: 'Maria Lopez',
    role: 'Product Lead at Logitech',
  },
]

const socials = [
  { type: 'linkedin', href: '#' },
  { type: 'google', href: '#' },
  { type: 'twitter', href: '#' },
]
const team = ['Samuel Willson', 'Angelina Hellhop', 'Kyle Generale', 'Joey Taylor']
const members = [...team, ...team].map((name, i) => ({ id: i, name, role: 'Digital Artist', socials }))

export default function AboutPage() {
  return (
    <>
      <div className="bg-forest">
        <HeroQuote
          theme="dark"
          title="This Headline Is The Gist Of The Your Whole Website That Can Either Make Or Break"
          quote="“E-commerce shipping Pack collects different ways to do quick shopping, pay in a second, and get all those stuff you need. There are smart delivery and polite service in the scenes. Each of them is realized in cold and warm colors with"
          author={jesica}
          action={{ label: 'Explore More About This', to: '/features' }}
          className="pt-[130px] pb-[208px]"
        />

        <section className="pb-[150px]">
          <Container>
            <SectionHeading dark className="mx-auto max-w-[740px] text-center md:text-[52px] md:leading-[62px]">
              Solutions that connect you to your Prospects &amp; Clients
            </SectionHeading>
            <div className="mt-14 grid gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <ServiceCard key={s.title} {...s} />
              ))}
            </div>
            <div className="mt-[38px] text-center">
              <Button to="/features" variant="outline-light">
                Button Text
              </Button>
            </div>
          </Container>
        </section>
      </div>

      <BenefitsGrid {...benefits} className="pt-[122px] pb-[90px]" />
      <Testimonial items={testimonials} className="pt-[150px] pb-[205px]" />

      <section className="pb-[150px]">
        <Container className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[44px] leading-[52px] font-bold tracking-[-0.02em]">1,500+</p>
            <p className="mt-2 max-w-[310px] text-lg leading-7">Customers who have used Tweakful engagement design approach</p>
          </div>
          <ul className="grid grid-cols-2 items-center gap-x-10 gap-y-[56px] sm:grid-cols-4 lg:w-[690px]">
            {clientLogos.map((logo) => (
              <li key={logo.name} className="flex justify-center">
                <img src={logo.src} alt={logo.name} style={{ height: logo.height }} className="w-auto" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pt-[41px] pb-[88px]">
        <Container>
          <SectionHeading>Meet Our Teammates</SectionHeading>
          <div className="mt-[62px] grid gap-x-[30px] gap-y-[90px] sm:grid-cols-2 lg:grid-cols-4">
            {members.map((m) => (
              <TeamCard key={m.id} {...m} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection {...cta} />
    </>
  )
}
