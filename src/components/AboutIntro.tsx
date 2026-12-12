import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import aboutBg from '../assets/about-bg.webp'
import aboutBgDark from '../assets/about-bg-dark.webp'

const paragraphs = [
  "My architecture background taught me to think in structures, relationships, constraints, and people. Product design gave me a different scale to apply that thinking — where a small interaction can change how someone experiences an entire product.",
  "For the past 3 years, I've designed B2C and B2B products end to end, across mobile apps, connected devices, and commercial fitness experiences.",
  "At Portl Technologies, I worked on UltraGym, UltraGym Pro, the Portl Studio smart mirror, and UltraGym's wearable apps for Android and Apple Watch — simplifying complex workflows, shaping new experiences, and designing for both the person using the product and the business behind it.",
]

const LINKS = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Behance', href: profile.behance },
  { label: 'Resume', href: profile.resume },
]

export function AboutIntro() {
  return (
    <section className="relative overflow-hidden px-5 pb-12 pt-24 sm:flex sm:min-h-dvh sm:items-center sm:py-32">
      {/* illustrated background — same treatment as the Hero section: on
          desktop the artwork sits full-bleed behind the text; on phones it
          becomes a band above the text so the paragraphs don't sit on the
          artwork. Separate light/dark-theme art (not just a filter) since
          the dark version is a genuine repaint, not a tinted copy */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <img src={aboutBg} alt="" className="block h-full w-full object-cover object-right dark:hidden" />
        <img src={aboutBgDark} alt="" className="hidden h-full w-full object-cover object-right dark:block" />
      </div>
      <div className="pointer-events-none -mx-5 mb-8 h-[46vh] min-h-72 md:hidden">
        <img src={aboutBg} alt="" className="block h-full w-full object-cover object-right dark:hidden" />
        <img src={aboutBgDark} alt="" className="hidden h-full w-full object-cover object-right dark:block" />
      </div>

      <LeafSprig className="pointer-events-none absolute -left-4 bottom-6 hidden h-36 w-36 text-accent-2 opacity-20 sm:block" />
      <LeafSprig className="pointer-events-none absolute bottom-0 left-24 hidden h-24 w-24 text-accent-2 opacity-15 sm:block" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto w-full max-w-6xl text-left"
      >
        <h1 className="max-w-xl font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-text sm:text-4xl">
          I trained as an architect. Somewhere along the way, I started designing products instead of buildings.
        </h1>
        <div className="mt-6 max-w-xl space-y-4 text-text-muted">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-6 text-sm text-text-muted">
          {profile.location} · {profile.availability} · open to {profile.workModes}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-text transition-colors hover:text-accent"
            >
              {l.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

const sprigLeaves = [
  { y: 122, side: 1, size: 1 },
  { y: 100, side: -1, size: 0.92 },
  { y: 78, side: 1, size: 0.84 },
  { y: 56, side: -1, size: 0.74 },
  { y: 34, side: 1, size: 0.62 },
]

function LeafSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 140" fill="currentColor" stroke="none" className={className} aria-hidden="true">
      <path d="M50 136 C49 96 49 56 50 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="50" cy="8" rx="8" ry="2.4" transform="rotate(90 50 8)" />
      {sprigLeaves.map(({ y, side, size }) => {
        const cx = 50 + side * 9 * size
        const cy = y - 2 * size
        const angle = side * 40
        return <ellipse key={y} cx={cx} cy={cy} rx={9 * size} ry={2.8 * size} transform={`rotate(${angle} ${cx} ${cy})`} />
      })}
    </svg>
  )
}
