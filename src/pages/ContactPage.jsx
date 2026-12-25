import Container from '../ui/Container'
import ContactInfoCard from '../ui/ContactInfoCard'
import ContactForm from '../ui/ContactForm'
import LogoRow from '../ui/LogoRow'
import SectionHeading from '../ui/SectionHeading'
import OfficeCard from '../ui/OfficeCard'
import img from '../data/assets'
import { contactLogos } from '../data/site'

const offices = [
  {
    title: 'Vancouver Office',
    address: '1085 Homer St. Vancouver BC, Canada V6B 2X5',
    image: img['office-vancouver'],
    mapUrl: 'https://maps.google.com/?q=1085+Homer+St+Vancouver',
  },
  {
    title: 'San Fransisco',
    address: '1085 Homer St. Vancouver BC, Canada V6B 2X5',
    image: img['office-map'],
    mapUrl: 'https://maps.google.com/?q=San+Francisco',
  },
]

const topics = ['Subscription & billing', 'Choosing a plan', 'Technical support', 'Partnership', 'Other']

export default function ContactPage() {
  return (
    <>
      <section className="relative">
        <div className="absolute inset-x-0 top-0 h-[550px] bg-lavender" aria-hidden="true" />
        <Container size="lg" className="relative flex flex-col gap-12 pt-[109px] lg:flex-row lg:items-start lg:justify-between xl:pr-[10px] xl:pl-[30px]">
          <div className="max-w-[520px]">
            <h1 className="text-[48px] leading-tight font-bold tracking-[-0.02em] text-black md:text-[64px] md:leading-[72px]">Contact Us</h1>
            <p className="mt-[29px] max-w-[490px] text-xl leading-8 text-gray-text">
              If you have any questions about the subscription or are not sure which plan is right for you, contact our team and let’s
              schedule a call.
            </p>
            <div className="mt-[98px] flex flex-wrap gap-[30px]">
              <ContactInfoCard label="Call us" value="(669) 984-9439" href="tel:+16699849439" />
              <ContactInfoCard label="Email us" value="hello@openthrive.com" href="mailto:hello@openthrive.com" variant="outline" />
            </div>
            <LogoRow logos={contactLogos} className="mt-[127px] gap-x-8 gap-y-4 pl-[13px]" />
          </div>
          <ContactForm
            className="w-full lg:w-[487px]"
            title="Let’s Talk 👋"
            text="If you have any question or issue’s to use our product. Fill the form below. We’ll help you."
            topics={topics}
            submitLabel="Contact Us"
          />
        </Container>
      </section>

      <section className="pt-[86px] pb-[175px]">
        <Container size="md">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <SectionHeading className="text-black md:w-[585px] md:text-[52px] md:leading-[62px]">Our offices</SectionHeading>
            <p className="max-w-[390px] pt-1 text-xl leading-[30px] text-gray-text">
              Amazing cities, totally tricked out offices. Explore the world of Tweakful.
            </p>
          </div>
          <div className="mt-[90px] grid gap-[60px] md:grid-cols-2">
            {offices.map((o) => (
              <OfficeCard key={o.title} {...o} />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
