import { motion } from 'motion/react'
import { ChevronDown, ArrowRight } from 'lucide-react'
import { BOOKING_URL, GOLD, GOLD_DARK, GOLD_PALE, CREAM, INK, STONE, fadeUp } from '../lib/constants'
import Eyebrow from './ui/Eyebrow'
import Divider from './ui/Divider'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex">

      {/* ── Desktop: 55/45 split layout ── */}
      <div className="hidden lg:flex w-full">

        <div className="w-[55%] relative overflow-hidden">
          <img
            src="/images/hero-socks.jpg"
            alt="FBM branded grip socks worn in the pilates studio, mirrored in a gold-framed mirror with lush plants"
            className="w-full h-full object-cover object-center"
            loading="eager"
            fetchpriority="high"
          />
          <div
            className="absolute inset-y-0 right-0 w-32 pointer-events-none"
            style={{ background: `linear-gradient(to right, transparent, ${CREAM})` }}
          />
        </div>

        <div
          className="w-[45%] flex flex-col justify-center px-14 xl:px-20 py-24"
          style={{ backgroundColor: CREAM }}
        >
          <motion.div
            className="max-w-md"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px 0px' }}
          >
            <Eyebrow>Uttoxeter, Staffordshire</Eyebrow>

            <h1
              className="font-serif font-light leading-[0.92] tracking-[-0.02em] mb-6"
              style={{ fontSize: 'clamp(56px, 6vw, 80px)', color: INK }}
            >
              Form<br />meets<br />feeling.
            </h1>

            <p className="font-sans font-light text-lg leading-relaxed mb-3 max-w-sm" style={{ color: INK }}>
              Boutique reformer pilates and an organic health bar — now open in Uttoxeter.
            </p>
            <p className="font-sans text-base leading-relaxed mb-10 max-w-sm" style={{ color: STONE }}>
              A premium wellness experience, designed for real life. Small classes, expert
              instruction, and something nourishing waiting after every session.
            </p>

            <motion.a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-sans font-medium text-sm px-7 py-4 text-white rounded-sm mb-10"
              style={{ backgroundColor: GOLD }}
              whileHover={{ backgroundColor: GOLD_DARK }}
              transition={{ duration: 0.2 }}
            >
              Book a Class
              <ArrowRight size={15} strokeWidth={1.5} />
            </motion.a>

            <Divider className="mb-6" />
            <p
              className="font-sans font-light text-xs tracking-[0.18em] uppercase"
              style={{ color: STONE }}
            >
              ✦ &nbsp;Reformer Pilates &nbsp;·&nbsp; Organic Health Bar &nbsp;·&nbsp; Uttoxeter
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Mobile: full-bleed image bg ── */}
      <div className="lg:hidden w-full relative min-h-screen flex flex-col justify-end">
        <img
          src="/images/hero-socks.jpg"
          alt="FBM branded grip socks in the pilates studio"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(29, 20, 5, 0.55)' }} />

        <div className="relative z-10 px-6 pb-16 pt-32">
          <Eyebrow light>Uttoxeter, Staffordshire</Eyebrow>

          <h1
            className="font-serif font-light leading-[0.92] tracking-[-0.02em] text-white mb-5"
            style={{ fontSize: 'clamp(56px, 14vw, 72px)' }}
          >
            Form<br />meets<br />feeling.
          </h1>

          <p className="font-sans font-light text-lg text-white leading-relaxed mb-2 max-w-xs">
            Boutique reformer pilates and an organic health bar — now open in Uttoxeter.
          </p>
          <p className="font-sans text-base leading-relaxed mb-8 max-w-xs" style={{ color: GOLD_PALE }}>
            Small classes, expert instruction, and something nourishing after every session.
          </p>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full justify-center font-sans font-medium text-sm py-4 text-white rounded-sm"
            style={{ backgroundColor: GOLD }}
          >
            Book a Class
          </a>
        </div>
      </div>

      {/* Scroll indicator — desktop only */}
      <div className="hidden lg:flex absolute bottom-8 left-[27.5%] -translate-x-1/2 flex-col items-center gap-1">
        <span className="font-sans text-xs tracking-widest uppercase" style={{ color: STONE, fontSize: '10px' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
        >
          <ChevronDown size={16} strokeWidth={1.5} style={{ color: STONE }} />
        </motion.div>
      </div>
    </section>
  )
}
