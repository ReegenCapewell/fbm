import { motion } from 'motion/react'
import { Settings2, Users, Leaf, ArrowRight } from 'lucide-react'
import { BOOKING_URL, GOLD, CREAM_SOFT, INK, STONE, fadeUp, fadeUpDelay } from '../lib/constants'
import Eyebrow from './ui/Eyebrow'
import Divider from './ui/Divider'

const BENEFITS = [
  {
    icon: Settings2,
    title: 'Precision Equipment',
    body: 'Our studio-grade reformers mean every body type and fitness level can train safely and effectively from day one.',
  },
  {
    icon: Users,
    title: 'Intimate Class Sizes',
    body: 'With a maximum of eight per session, your instructor is present with you — not performing to a crowd. Technique is everything here.',
  },
  {
    icon: Leaf,
    title: 'Studio to Health Bar',
    body: 'Every class ends where it should — with something nourishing. Step off the reformer and straight into the health bar. The full reset, in one place.',
  },
]

const FORMATS = ['Beginner Foundations', 'Strength & Sculpt', 'Mindful Flow', 'Reformer & Restore']

export default function Studio() {
  return (
    <section
      id="studio"
      className="py-24 lg:py-32 px-6"
      style={{ backgroundColor: CREAM_SOFT }}
      aria-label="Reformer pilates studio"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <Eyebrow>Reformer Pilates</Eyebrow>
          <h2
            className="font-serif font-light mb-6"
            style={{ fontSize: 'clamp(32px, 4vw, 48px)', color: INK, lineHeight: 1.08 }}
          >
            Strength. Alignment. Something that actually works.
          </h2>
          <p className="font-sans text-base lg:text-lg leading-relaxed mb-10" style={{ color: STONE }}>
            Our reformer classes are led by expert instructors in a small-group setting — so
            you receive real attention, real correction, and real results.
          </p>

          <div className="mb-10">
            {BENEFITS.map((b, i) => {
              const Icon = b.icon
              return (
                <div key={b.title}>
                  <div className="flex gap-5 py-6">
                    <div className="flex-shrink-0 mt-0.5">
                      <Icon size={20} strokeWidth={1.5} style={{ color: GOLD }} />
                    </div>
                    <div>
                      <h3 className="font-sans font-medium text-base mb-1" style={{ color: INK }}>
                        {b.title}
                      </h3>
                      <p className="font-sans text-sm leading-relaxed" style={{ color: STONE }}>
                        {b.body}
                      </p>
                    </div>
                  </div>
                  {i < BENEFITS.length - 1 && <Divider />}
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {FORMATS.map((f) => (
              <span
                key={f}
                className="font-sans text-xs font-medium px-4 py-2 rounded-sm border tracking-wide"
                style={{ borderColor: GOLD, color: GOLD, backgroundColor: 'transparent' }}
              >
                {f}
              </span>
            ))}
          </div>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-sans text-sm font-medium transition-opacity hover:opacity-70"
            style={{ color: GOLD }}
          >
            View classes and book your spot
            <motion.span className="inline-flex" whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
              <ArrowRight size={15} strokeWidth={1.5} />
            </motion.span>
          </a>
        </motion.div>

        <motion.div
          className="order-first lg:order-last"
          variants={fadeUpDelay(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <div className="rounded overflow-hidden aspect-[4/5] lg:aspect-[3/4]">
            <img
              src="/images/studio-opening.jpg"
              alt="Form By Miller studio — founder celebrating the opening with lush plants and a gold-framed mirror"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
