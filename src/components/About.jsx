import { motion } from 'motion/react'
import { CREAM, GOLD, STONE, fadeUp, fadeUpDelay } from '../lib/constants'
import Eyebrow from './ui/Eyebrow'
import Divider from './ui/Divider'

export default function About() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 px-6"
      style={{ backgroundColor: CREAM }}
      aria-label="About Form By Miller"
    >
      <div className="max-w-2xl mx-auto text-center">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <Eyebrow>The Studio</Eyebrow>
          <h2
            className="font-serif font-light mb-10"
            style={{ fontSize: 'clamp(36px, 5vw, 52px)', color: '#1E1A14', lineHeight: 1.05 }}
          >
            This is your hour.
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUpDelay(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <p className="font-sans text-base lg:text-lg leading-relaxed mb-10" style={{ color: STONE }}>
            Form By Miller was built around a simple belief: that access to a premium, supportive
            wellness experience shouldn't require a commute to the city.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUpDelay(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <Divider className="mb-8" />
          <blockquote
            className="font-serif italic text-center py-8 px-4"
            style={{ fontSize: 'clamp(24px, 4vw, 36px)', color: GOLD, lineHeight: 1.3 }}
          >
            "The city has always had this.
            <br />Now, so does Uttoxeter."
          </blockquote>
          <Divider className="mb-10" />
        </motion.div>

        <motion.div
          variants={fadeUpDelay(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <p className="font-sans text-base lg:text-lg leading-relaxed mb-10" style={{ color: STONE }}>
            Reformer pilates is one of the most effective and low-impact full-body workouts
            available — and here, it's paired with an organic health bar where every ingredient
            is chosen with the same intention as every class we teach.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUpDelay(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <p className="font-sans text-base lg:text-lg leading-relaxed" style={{ color: STONE }}>
            Whether you're returning to movement after years away, managing an injury, or simply
            seeking a practice that leaves you feeling genuinely good — you belong here.
          </p>
        </motion.div>

      </div>
    </section>
  )
}
