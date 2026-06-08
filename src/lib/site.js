// Single source of truth for everything brand / content related.
// Edit these values to update the whole site.

export const SITE = {
  name: 'Pixelive',
  email: 'contact@pixelive.co.uk',
  formUrl: 'https://forms.gle/ywY4hDBTbaMBhaLR8',
  tagline: 'Websites · Apps · AI · Growth',
  startingPrice: '£500',
  location: 'United Kingdom',
}

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Team', href: '#team' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export const SERVICES = [
  {
    icon: 'Globe',
    title: 'Websites',
    description:
      'Fast, beautiful, conversion-focused sites — from one-page launches to full marketing sites. Built to load instantly and look stunning on every screen.',
    points: ['Custom design', 'Mobile-first', 'SEO ready'],
  },
  {
    icon: 'AppWindow',
    title: 'Web Apps',
    description:
      'Interactive products, dashboards and booking systems. Modern, reliable software that does real work for your business.',
    points: ['Dashboards', 'Booking & portals', 'Integrations'],
  },
  {
    icon: 'Sparkles',
    title: 'AI Integration',
    description:
      'Smart chat assistants, content automation and AI features that save you hours and wow your customers.',
    points: ['AI chat & support', 'Automation', 'Smart content'],
  },
  {
    icon: 'TrendingUp',
    title: 'Growth',
    description:
      'Once you launch, we help you grow — SEO, analytics and ongoing improvements that turn visitors into customers.',
    points: ['SEO & speed', 'Analytics', 'Ongoing care'],
  },
]

export const PROCESS = [
  {
    step: '01',
    title: 'Discover',
    description:
      'A quick, no-pressure chat to understand your business, your goals and what success looks like for you.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'We craft a look that feels unmistakably yours — modern, on-brand and built to convert.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'We bring it to life with clean, fast code and the latest tech — animations included, performance guaranteed.',
  },
  {
    step: '04',
    title: 'Launch & Grow',
    description:
      'We ship it, make sure everything sings, and stick around to help you grow with confidence.',
  },
]

export const PRICING = [
  {
    name: 'Launch',
    price: '£500',
    cadence: 'starting from',
    tagline: 'Perfect for getting online, fast.',
    featured: false,
    features: [
      'Beautiful one-page website',
      'Mobile-first & responsive',
      'Contact form & socials',
      'Basic SEO setup',
      'Live in ~1–2 weeks',
    ],
    cta: 'Start here',
  },
  {
    name: 'Business',
    price: 'Custom',
    cadence: 'tailored quote',
    tagline: 'Multi-page sites, web apps & AI features.',
    featured: true,
    features: [
      'Everything in Launch',
      'Multi-page custom design',
      'Web app & AI features',
      'CMS so you can edit it',
      'Priority support',
    ],
    cta: 'Enquire now',
  },
  {
    name: 'Growth',
    price: "Let's talk",
    cadence: 'ongoing partnership',
    tagline: 'We build, maintain and grow with you.',
    featured: false,
    features: [
      'Everything in Business',
      'Ongoing improvements',
      'SEO & analytics',
      'Monthly reporting',
      'Dedicated support',
    ],
    cta: 'Book a call',
  },
]

export const TEAM = [
  {
    name: 'Naima',
    role: 'Sales & Client Success',
    initials: 'N',
    blurb:
      'Your first point of contact. Naima listens to what you need, maps out the right plan and makes sure the whole journey feels easy from day one.',
    accent: 'from-cyan to-azure',
  },
  {
    name: 'Andrei',
    role: 'Delivery & Engineering',
    initials: 'A',
    blurb:
      'The builder. Andrei turns the plan into a fast, polished product — handling design, development and launch so everything just works.',
    accent: 'from-violet to-magenta',
  },
]

export const STATS = [
  { value: '£500', label: 'Websites from' },
  { value: '1–2 wks', label: 'Typical launch' },
  { value: '100%', label: 'Custom built' },
  { value: 'UK', label: 'Based & run' },
]
