export interface CaseStudyProject {
  type: 'case-study'
  slug: string
  title: string
  tagline: string
  summary: string
  cover: string
  /** CSS aspect-ratio for the cover image, tuned per image so it crops cleanly */
  coverAspect: string
  tags: string[]
  highlights: string[]
  /** optional external "App Link" shown next to the title on the selected-work card */
  appLink?: string
}

export interface ExternalProject {
  type: 'external'
  title: string
  tagline: string
  href: string
  tags: string[]
  cover: string
}

export type Project = CaseStudyProject | ExternalProject

export const caseStudies: CaseStudyProject[] = [
  {
    type: 'case-study',
    slug: 'ultragym-pro',
    title: 'UltraGym Pro',
    tagline:
      'A commercial smart-gym experience designed for gyms, hotels, and workplaces, combining digital resistance training with a connected touchscreen experience.',
    summary:
      "Designing a 21.5-inch vertical interface for a user who's standing, moving, pulling and exerting force — not sitting calmly a foot from a laptop.",
    cover: `${import.meta.env.BASE_URL}case-studies/ultragym-pro/cover.jpg`,
    coverAspect: '4 / 3',
    tags: ['Hardware UI', 'UX Research', '0→1'],
    highlights: ['End to End', 'Ownership'],
  },
  {
    type: 'case-study',
    slug: 'ultragym-ux-study',
    title: 'UltraGym UX Study',
    tagline:
      'A connected home-gym experience that brings guided workouts, personalised training, and real-time progress tracking into one companion app.',
    summary:
      'UltraGym combines smart fitness hardware with a companion app. My goal was to remove the friction that stood between users and their workout.',
    cover: `${import.meta.env.BASE_URL}case-studies/ultragym-ux/cover.jpg`,
    coverAspect: '4 / 3',
    tags: ['Product Design', 'System Thinking', 'Mobile'],
    highlights: ['Redesign', 'Customer Experience Design'],
    appLink: 'https://play.google.com/store/apps/details?id=com.portl.fitness&pcampaignid=web_share',
  },
]

export const externalProjects: ExternalProject[] = [
  {
    type: 'external',
    title: 'Portl Ultragym',
    tagline: 'Smart Home Gym',
    href: 'https://www.behance.net/gallery/246583121/Smart-Home-Gym-Companion-App',
    tags: ['Fitness', 'Mobile App'],
    cover: `${import.meta.env.BASE_URL}other-work/portl-ultragym.webp`,
  },
  {
    type: 'external',
    title: 'Portl Studio',
    tagline: 'Smart Mirror',
    href: 'https://www.behance.net/gallery/246870821/Portl-Studio-Mirror',
    tags: ['Fitness', 'Interface'],
    cover: `${import.meta.env.BASE_URL}other-work/portl-studio.jpg`,
  },
  {
    type: 'external',
    title: 'Rider',
    tagline: 'Ridesharing Service App',
    href: 'https://www.behance.net/gallery/199655691/Riider-Ridesharing-service-app',
    tags: ['Mobility', 'Mobile App'],
    cover: `${import.meta.env.BASE_URL}other-work/rider.webp`,
  },
  {
    type: 'external',
    title: 'Craftie',
    tagline: 'Ecommerce Site',
    href: 'https://www.behance.net/gallery/200909607/Craftie-Flower-Craft-website',
    tags: ['Ecommerce', 'Web'],
    cover: `${import.meta.env.BASE_URL}other-work/craftie.webp`,
  },
]

/** Work history, newest first. Titles and dates match the resume. */
export const designJourney: {
  company: string
  title: string
  dates: string
  /** start year, shown on the timeline marker */
  year: string
  description: string
  link?: string
}[] = [
  {
    company: 'Freelance',
    title: 'Independent Product & Website Designer',
    dates: 'Aug – Nov 2026',
    year: '2026',
    description:
      'For Caps Delivery, I owned the end-to-end design of a multi-platform delivery ecosystem — the Customer, Delivery Partner and Restaurant apps — from user flows and wireframes to interactive prototypes and high-fidelity interfaces across mobile and web. For Boco Ventures, I spent two months as a Senior UI/UX Website Designer, turning client requirements into structured digital experiences through iterative design.',
  },
  {
    company: 'Portl Technologies',
    title: 'Product - UI/UX Designer',
    dates: 'Jan 2025 – Jul 2026',
    year: '2025',
    description:
      'Led UX strategy and 0→1 product design across a connected ecosystem of mobile apps, smart fitness mirrors, connected gym hardware, wearables, analytics and AI-assisted coaching — working directly with leadership, engineering, hardware and AI/ML teams. Most of the focus was on reducing friction during workouts: clearer guidance, faster interactions and transitions that feel natural mid-session. I also built Portl’s design system from scratch.',
    link: 'portl.co',
  },
  {
    company: 'ZAZZ IT Solutions Pvt Ltd',
    title: 'UI/UX Designer (Contract)',
    dates: 'Jun – Nov 2024',
    year: '2024',
    description:
      'Contributed to the end-to-end design of Mind Body Science, a wellness app bringing together fitness and nutrition tracking, mindfulness journaling, meditation and personalised workout recommendations. I designed user flows, wireframes, prototypes and production-ready UI in Figma, contributed to a scalable design system, and worked with developers to keep the build true to the design.',
    link: 'zazz.io',
  },
  {
    company: 'Aliens Group Pvt Ltd',
    title: 'Intern Designer · Architecture',
    dates: 'Jan – Jun 2023',
    year: '2023',
    description:
      'Developed 3D models, visualisations and architectural drawings, and owned the design of a check dam and reservoir feature from concept to detailed drawings. Architecture taught me to think in systems — how people enter spaces, where attention moves, what creates friction — and those ideas carried naturally into product design.',
    link: 'aliensgroup.in',
  },
]

export const faqs = [
  {
    question: 'Why did you move from architecture to product design?',
    answer:
      'Both fields revolve around how people move through experiences. One happens in physical spaces. The other happens through interactions, screens, and systems.',
  },
  {
    question: 'What usually catches your attention first in a product?',
    answer:
      'The rhythm of interactions — the space between actions, and whether the interface gets out of the way when it should.',
  },
  {
    question: "What's your design process actually like?",
    answer:
      'Research first, even when it feels slower. I go outside the product — talk to users, observe context, test assumptions — before I let myself touch a screen.',
  },
  {
    question: 'What’s something you overthink while designing?',
    answer:
      'Whether the default state is doing too much for the user, or not enough. Getting that balance right usually takes a few rounds.',
  },
  {
    question: 'How do you know a design is finally working?',
    answer:
      'When people stop mentioning the interface at all, and just talk about what they accomplished with it.',
  },
  {
    question: "What's your most repeated sentence during design reviews?",
    answer: '"Does this interaction make sense for someone actually using it right now?"',
  },
]
