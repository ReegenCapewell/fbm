import { motion } from 'motion/react'
import { GOLD_DARK, GOLD_PALE, fadeUp, fadeUpDelay } from '../lib/constants'
import Eyebrow from './ui/Eyebrow'

const DRINKS = [
  { name: 'The Reset',  desc: 'Cold-pressed greens, ginger, lemon, and spirulina. Post-class ritual.' },
  { name: 'The Refuel', desc: 'Banana, almond butter, oat milk, and dates. Slow energy, no crash.' },
  { name: 'The Glow',   desc: 'Mango, turmeric, coconut water, and black pepper. Anti-inflammatory and bright.' },
  { name: 'The Calm',   desc: 'Ashwagandha, cacao, oat milk, and honey. Evening wind-down.' },
]

export default function HealthBar() {
  return (
    <section
      id="health-bar"
      className="py-24 lg:py-32 px-6"
      style={{ backgroundColor: GOLD_DARK }}
      aria-label="The organic health bar"
    >
      <div className="max-w-5xl mx-auto">

        <motion.div
          className="text-center mb-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <Eyebrow light>The Health Bar</Eyebrow>
          <h2
            className="font-serif font-light text-white mb-8"
            style={{ fontSize: 'clamp(36px, 5vw, 52px)', lineHeight: 1.05 }}
          >
            Nourish the hour you just gave yourself.
          </h2>
          <p
            className="font-sans font-light text-base lg:text-lg leading-relaxed max-w-2xl mx-auto mb-4"
            style={{ color: '#E8DFD0' }}
          >
            Our organic health bar is the other half of the Form By Miller experience.
            Every smoothie, juice, and wellness drink is made with whole, organic ingredients —
            chosen for how they make you feel, not just how they look.
          </p>
          <p
            className="font-sans font-light text-base lg:text-lg leading-relaxed max-w-xl mx-auto"
            style={{ color: '#E8DFD0' }}
          >
            No fillers. No compromises. Just genuinely good things to drink after genuinely good work.
          </p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 gap-4 mb-14"
          variants={fadeUpDelay(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          {DRINKS.map((drink) => (
            <motion.div
              key={drink.name}
              className="rounded p-6"
              style={{
                backgroundColor: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(245,237,214,0.18)',
              }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.3 }}
            >
              <h3
                className="font-serif italic mb-2"
                style={{ fontSize: '22px', color: '#FAF9F6', lineHeight: 1.2 }}
              >
                {drink.name}
              </h3>
              <p className="font-sans font-light text-sm leading-relaxed" style={{ color: '#C9BBA8' }}>
                {drink.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center"
          variants={fadeUpDelay(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <p
            className="font-serif italic"
            style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', color: GOLD_PALE, lineHeight: 1.5 }}
          >
            "Because what you put in matters as much as what you put out."
          </p>
        </motion.div>

      </div>
    </section>
  )
}
