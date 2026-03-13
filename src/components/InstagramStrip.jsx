import { motion } from 'motion/react'
import { Instagram, ArrowRight } from 'lucide-react'
import { CREAM, GOLD, INK, fadeUp, fadeUpDelay } from '../lib/constants'
import Eyebrow from './ui/Eyebrow'

const IG_IMAGES = [
  { src: '/images/ig-newspaper.jpg',  alt: 'The Pilates Times newspaper — Form By Miller launch announcement held by a woman in pilates wear' },
  { src: '/images/ig-tray-person.jpg', alt: 'FBM welcome tray with branded matcha drink, coffee cup, and FBM grip socks held by a person in brown activewear' },
  { src: '/images/ig-tray-sofa.jpg',  alt: 'FBM welcome tray with matcha, coffee and grip socks resting on an orange leather sofa' },
  { src: '/images/ig-socks.jpg',      alt: 'FBM branded grip socks on a person lying by a gold-framed mirror surrounded by lush green plants' },
  { src: '/images/ig-opening.jpg',    alt: "Form By Miller founder jumping with excitement holding a sign reading \"We're opening on Saturday 28th March\"" },
  { src: '/images/ig-print.jpg',      alt: 'Form By Miller coming soon printed marketing materials laid on a table with a branded matcha drink' },
]

export default function InstagramStrip() {
  return (
    <section
      className="pb-24 px-6 pt-4"
      style={{ backgroundColor: CREAM }}
      aria-label="Instagram feed"
    >
      <div className="max-w-5xl mx-auto">

        <motion.div
          className="text-center mb-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          <Eyebrow>@formbymiller</Eyebrow>
          <p
            className="font-serif italic"
            style={{ fontSize: 'clamp(24px, 3vw, 32px)', color: INK, lineHeight: 1.2 }}
          >
            Follow the build.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-3 gap-1.5 mb-8"
          variants={fadeUpDelay(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px 0px' }}
        >
          {IG_IMAGES.map((img, i) => (
            <motion.div
              key={i}
              className="relative aspect-square overflow-hidden cursor-pointer"
              style={{ borderRadius: '4px' }}
              whileHover="hover"
              initial="rest"
              animate="rest"
            >
              <motion.img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover object-center"
                loading="lazy"
                variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
                transition={{ duration: 0.5 }}
              />
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                style={{ backgroundColor: 'rgba(139,96,0,0.55)' }}
                variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                transition={{ duration: 0.3 }}
              >
                <Instagram size={28} strokeWidth={1.5} className="text-white" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center">
          <a
            href="https://instagram.com/formbymiller"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-sans font-medium text-sm transition-opacity hover:opacity-70"
            style={{ color: GOLD }}
          >
            Follow us on Instagram
            <motion.span className="inline-flex" whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
              <ArrowRight size={14} strokeWidth={1.5} />
            </motion.span>
          </a>
        </div>

      </div>
    </section>
  )
}
