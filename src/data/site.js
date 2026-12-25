import img from './assets'

export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/home-dark' },
  { label: 'About Us', to: '/about' },
  { label: 'Help', to: '/contact' },
]

export const headerCta = { label: 'Book A Meeting', to: '/contact' }

export const footer = {
  about: {
    title: 'About Tweakful',
    text: 'Tweakful is HubSpot Theme Based On Engagement Design Framework, designed & developed by Openthrive.',
    link: { label: 'Button Text', to: '/about' },
  },
  linkRows: [
    [
      { label: 'Contact', to: '/contact' },
      { label: 'Career', to: '/about' },
      { label: 'Privacy Plocy', to: '#' },
      { label: 'Terms Of Services', to: '#' },
      { label: 'GDPR', to: '#' },
      { label: 'FAQs', to: '/contact' },
    ],
    [
      { label: 'Blog', to: '#' },
      { label: 'Capabilities', to: '/features' },
      { label: 'Resources', to: '#' },
      { label: 'Partnership  Integration', to: '#' },
    ],
  ],
  tagline: 'B2B website and engagement design solution that transform marketing and sales performance like never before.',
  copyright: '© 2015-2020 Openthrive. All right reserved.',
}

/* ---------- logos ---------- */
export const heroLogos = [
  { name: 'Logitech', src: img.logitech, height: 33 },
  { name: 'Google', src: img.google, height: 33 },
  { name: 'Amazon', src: img['amazon-com'], height: 33 },
]

export const partnerLogos = [
  { name: 'Philips', src: img.philips, height: 22 },
  { name: 'Logitech', src: img.logitech, height: 33 },
  { name: 'Amazon', src: img['amazon-com'], height: 33 },
  { name: 'Facebook', src: img.facebook, height: 31 },
  { name: 'Google', src: img.google, height: 33 },
  { name: 'LinkedIn', src: img.linkedin, height: 38 },
]

export const contactLogos = [
  { name: 'Google', src: img['google-dark'], height: 27 },
  { name: 'Amazon', src: img.amazon, height: 22 },
  { name: 'Intel', src: img.intel, height: 40 },
  { name: 'Atlassian', src: img.atlassian, height: 14 },
]

export const clientLogos = [
  { name: 'Airbnb', src: img.airbnb, height: 32 },
  { name: 'Amazon', src: img['amazon-color'], height: 32 },
  { name: 'FedEx', src: img.fedex, height: 31 },
  { name: 'Microsoft', src: img.microsoft, height: 28 },
  { name: 'Google', src: img['google-color'], height: 31 },
  { name: 'OLA', src: img.ola, height: 34 },
  { name: 'Walmart', src: img.walmart, height: 30 },
  { name: 'OYO', src: img.oyo, height: 30 },
]

/* ---------- shared sections ---------- */
const lorem = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mattis et sed nam sem tellus erat.'

export const benefits = {
  title: 'Benefits of working with us',
  items: [
    { icon: img['benefit-1'], title: 'Time zones ain’t no thing', text: lorem },
    { icon: img['benefit-2'], title: 'Full spectrum of services', text: lorem },
    { icon: img['benefit-3'], title: 'Impossible? We’re on it', text: lorem },
    { icon: img['benefit-4'], title: 'Flexible work terms', text: lorem },
  ],
}

const storyQuote = 'Nowadays, it isn’t uncommon to see lenders rapidly adopting a digital lending strategy to streamline the lending process'

export const successStories = [1, 2, 3].map((n) => ({
  quote: storyQuote,
  company: 'Logitech',
  logo: img['logitech-story'],
  person: `Client ${n}`,
  image: img['story-woman'],
  link: { label: 'Read Complete Case Study', to: '#' },
}))

export const processSteps = [
  { title: 'Ideate', text: 'Turn your idea from concept to MVP', icon: img['approach-1'] },
  { title: 'Design', text: 'Sketch out the product to align the user needs', icon: img['approach-2'] },
  { title: 'Develop', text: 'Convert the designs into a live application', icon: img['approach-3'] },
  { title: 'Deploy', text: 'Launching the application to the market', icon: img['approach-4'] },
]

export const cta = {
  title: 'The Is Closing Headline To Make A Impact For Call To Action',
  text: 'Nowadays, it isn’t uncommon to see lenders rapidly adopting a digital lending strategy to streamline the lending process nowadays, it isn’t uncommon to see lenders rapidly',
  action: { label: 'Book A Meeting', to: '/contact' },
}

export const featureText = 'Gorgeous, high-quality design system for mobile, tablet and desktop devices a few reasons'

export const hero = {
  title: 'This Headline Is The Gist Of The Your Whole Website',
  text: 'And the description of hero section is follow up message after the punch of a great headline. So, make it short, simple, descriptive and to the point.',
  action: { label: 'Book A Meeting', to: '/contact' },
  secondaryText: 'Here you can put secondary action statement & CTA',
  logos: heroLogos,
  image: img['hero-woman'],
}

export const jesica = { name: 'Jesica Kumari', role: 'CEO Of Acme Limited', avatar: img['avatar-jesica'] }
