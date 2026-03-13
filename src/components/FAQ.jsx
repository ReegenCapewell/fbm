import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { CREAM, CREAM_WARM, GOLD, INK, STONE, fadeUp, fadeUpDelay } from '../lib/constants'
import Eyebrow from './ui/Eyebrow'

const FAQS = [
  {
    q: 'How do I book a class?',
    a: 'You can browse our full class schedule and book directly through our booking platform — just tap "Book a Class" anywhere on this page. You\'ll be able to see all available sessions, class types, and secure your spot in a few clicks.',
  },
  {
    q: 'Do I need prior pilates experience?',
    a: 'Not at all. Our Beginner Foundations classes are designed for people who have never set foot on a reformer. You\'ll receive full instruction on equipment setup, movement principles, and safe technique before your first class.',
  },
  {
    q: 'What\'s a reformer, and why does it matter?',
    a: 'A pilates reformer is a specialist piece of resistance equipment that uses a sliding carriage, springs, and pulleys to provide variable, controlled resistance. It allows for a full-body workout that is simultaneously strengthening, lengthening, and low-impact — making it accessible to almost everyone, regardless of age or fitness level.',
  },
  {
    q: 'How many people are in each class?',
    a: 'A maximum of eight. We deliberately keep our class sizes small so that your instructor can offer you individual attention, cue your technique in real time, and ensure every session is genuinely valuable — not just attended.',
  },
  {
    q: 'What does the health bar serve?',
    a: 'Our health bar offers a curated menu of organic smoothies, cold-pressed juices, and wellness drinks — all made to order using whole, quality ingredients. Think post-class recovery, slow-energy refuels, and anti-inflammatory blends. No powders with unpronounceable ingredients. Nothing that doesn\'t belong there.',
  },
  {
    q: 'What should I bring to my first class?',
    a: 'Just yourself and something comfortable to wear. Grip socks are required for safety on the reformer — we stock FBM branded ones if you need a pair. Bring a water bottle if you\'d like, and come ready to enjoy the health bar afterwards.',
  },
  {
    q: 'Where exactly is Form By Miller located?',
    a: 'We\'re based in Uttoxeter, Staffordshire — centrally located with parking nearby. Find us on our booking page or reach out via Instagram @formbymiller and we\'ll point you in the right direction.',
  },
]

function FAQItem({ item, isOpen, onToggle, index }) {
  return (
    <div className="border-b" style={{ borderColor: CREAM_WARM }}>
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center py-5 text-left gap-4"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span
          className="font-sans font-medium text-base transition-colors duration-200"
          style={{ color: isOpen ? GOLD : INK }}
        >
          {item.q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex-shrink-0"
        >
          <ChevronDown size={18} strokeWidth={1.5} style={{ color: isOpen ? GOLD : STONE }} aria-hidden="true" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            role="region"
            id={`faq-answer-${index}`}
            aria-labelledby={`faq-question-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p className="font-sans text-base leading-relaxed pb-5 pr-8" style={{ color: STONE }}>
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section
      id="faq"
      className="py-24 lg:py-32 px-6"
      style={{ backgroundColor: CREAM }}
      aria-label="Frequently asked questions"
    >
      <div className="max-w-3xl mx-auto">

        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <Eyebrow>Questions</Eyebrow>
          <h2
            className="font-serif font-light"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)', color: INK, lineHeight: 1.1 }}
          >
            Answers to the things you're probably wondering.
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUpDelay(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          {FAQS.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
              index={i}
            />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
