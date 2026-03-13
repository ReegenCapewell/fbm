import { motion } from 'motion/react'
import { Star, Leaf, Calendar } from 'lucide-react'
import { CREAM, CREAM_SOFT, CREAM_WARM, GOLD, GOLD_PALE, INK, STONE, fadeUp, fadeUpDelay } from '../lib/constants'
import Eyebrow from './ui/Eyebrow'

const PERKS = [
  {
    icon: Star,
    title: 'Small group classes',
    body: 'Maximum eight per session. Your instructor knows your name, your goals, and your limits.',
  },
  {
    icon: Leaf,
    title: 'Organic health bar',
    body: 'Every drink is made to order from whole, organic ingredients. No shortcuts, no fillers.',
  },
  {
    icon: Calendar,
    title: 'Flexible scheduling',
    body: 'Morning, evening, and weekend classes — built around how you actually live.',
  },
]

export default function SocialProof() {
  return (
    <section
      id="about-us"
      className="py-24 lg:py-32 px-6"
      style={{ backgroundColor: CREAM_SOFT }}
      aria-label="Founding member benefits"
    >
      <div className="max-w-4xl mx-auto">

        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <Eyebrow>The Experience</Eyebrow>
          <h2
            className="font-serif font-light mb-6"
            style={{ fontSize: 'clamp(30px, 4vw, 46px)', color: INK, lineHeight: 1.1 }}
          >
            Everything you need, in one place.
          </h2>
          <p
            className="font-sans text-base lg:text-lg leading-relaxed max-w-2xl mx-auto"
            style={{ color: STONE }}
          >
            Form By Miller was built to be the studio you actually want to come back to.
            Expert instruction, an intimate atmosphere, and an organic health bar — all under
            one roof, right here in Uttoxeter.
          </p>
        </motion.div>

        <motion.div
          className="mb-16 max-w-xl mx-auto"
          variants={fadeUpDelay(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <div className="bg-white rounded-r shadow-sm p-8" style={{ borderLeft: `4px solid ${GOLD}` }}>
            <blockquote
              className="font-serif italic mb-5"
              style={{ fontSize: '22px', color: GOLD, lineHeight: 1.45 }}
            >
              "I wanted to create the space I was driving 40 minutes to find — and bring it
              home to where I actually live."
            </blockquote>
            <p className="font-sans text-sm" style={{ color: STONE }}>
              — The Team at Form By Miller
            </p>
          </div>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-3 gap-6"
          variants={fadeUpDelay(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          {PERKS.map((perk) => {
            const Icon = perk.icon
            return (
              <div
                key={perk.title}
                className="text-center p-6 rounded"
                style={{ backgroundColor: CREAM, border: `1px solid ${CREAM_WARM}` }}
              >
                <div
                  className="w-10 h-10 rounded-sm flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: GOLD_PALE }}
                >
                  <Icon size={18} strokeWidth={1.5} style={{ color: GOLD }} />
                </div>
                <h3 className="font-sans font-medium text-sm mb-2" style={{ color: INK }}>
                  {perk.title}
                </h3>
                <p className="font-sans font-light text-sm leading-relaxed" style={{ color: STONE }}>
                  {perk.body}
                </p>
              </div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}
