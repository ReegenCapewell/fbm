import { motion } from 'motion/react'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { BOOKING_URL, GOLD, GOLD_PALE, CREAM, CREAM_SOFT, fadeUp, fadeUpDelay } from '../lib/constants'
import Eyebrow from './ui/Eyebrow'

const HIGHLIGHTS = [
  { icon: CheckCircle, text: 'Classes for all levels — complete beginners welcome' },
  { icon: CheckCircle, text: 'Maximum 8 per class — real instruction, real results' },
  { icon: CheckCircle, text: 'Organic health bar open after every session' },
]

export default function BookCTA() {
  return (
    <section
      id="book"
      className="py-24 lg:py-32 px-6"
      style={{ backgroundColor: GOLD }}
      aria-label="Book a class"
    >
      <div className="max-w-2xl mx-auto text-center">

        <motion.div
          className="mb-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <Eyebrow light>Book a Class</Eyebrow>
          <h2
            className="font-serif font-light text-white mb-6"
            style={{ fontSize: 'clamp(36px, 5vw, 52px)', lineHeight: 1.05 }}
          >
            Your hour is waiting.
          </h2>
          <p
            className="font-sans font-light text-base lg:text-lg leading-relaxed max-w-xl mx-auto mb-10"
            style={{ color: CREAM_SOFT }}
          >
            Browse our class schedule and secure your spot. Whether it's your first time on a
            reformer or a familiar ritual — there's a session here for you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-2">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-start gap-2 text-left">
                <Icon size={16} strokeWidth={1.5} className="flex-shrink-0 mt-0.5" style={{ color: GOLD_PALE }} />
                <span className="font-sans font-light text-sm" style={{ color: CREAM_SOFT }}>{text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={fadeUpDelay(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <motion.a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-sans font-medium text-base px-10 py-4 rounded-sm"
            style={{ backgroundColor: CREAM, color: GOLD }}
            whileHover={{ opacity: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            View Classes &amp; Book
            <ArrowRight size={16} strokeWidth={1.5} />
          </motion.a>
          <p className="font-sans text-xs mt-6" style={{ color: GOLD_PALE, opacity: 0.75 }}>
            Bookings powered by Momence
          </p>
        </motion.div>

      </div>
    </section>
  )
}
