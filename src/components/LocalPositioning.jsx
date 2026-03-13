import { motion } from 'motion/react'
import { CREAM, GOLD, INK, STONE, fadeUp, fadeUpDelay } from '../lib/constants'
import Eyebrow from './ui/Eyebrow'

export default function LocalPositioning() {
  return (
    <section
      className="py-24 lg:py-32 px-6"
      style={{ backgroundColor: CREAM }}
      aria-label="Why Uttoxeter"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        <motion.div
          className="text-center lg:text-left"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <p
            className="font-serif font-light leading-[0.88] select-none"
            style={{
              fontSize: 'clamp(64px, 10vw, 120px)',
              color: GOLD,
              opacity: 0.15,
              letterSpacing: '-0.03em',
              lineHeight: 0.9,
            }}
            aria-hidden="true"
          >
            5 min<br />from<br />home.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUpDelay(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <Eyebrow>Our Community</Eyebrow>
          <h2
            className="font-serif font-light mb-8"
            style={{ fontSize: 'clamp(30px, 4vw, 44px)', color: INK, lineHeight: 1.1 }}
          >
            World-class wellness. Five minutes from home.
          </h2>

          <div className="space-y-5">
            <p className="font-sans text-base lg:text-lg leading-relaxed" style={{ color: STONE }}>
              For too long, a studio like this meant a drive to Derby, Stafford, or further.
              Form By Miller exists because we believe your postcode shouldn't determine your
              access to exceptional wellness.
            </p>
            <p className="font-sans text-base lg:text-lg leading-relaxed" style={{ color: STONE }}>
              We're building something rooted in this community — a space where familiar faces
              become your Saturday morning ritual, where your instructor knows your name and your
              goals, and where the quality of the experience is never compromised just because
              we're not in a city.
            </p>
            <p className="font-sans font-medium text-base lg:text-lg leading-relaxed" style={{ color: INK }}>
              This is Uttoxeter's studio. And it's the real thing.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
