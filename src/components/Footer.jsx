import { motion } from 'motion/react'
import { Instagram, Mail } from 'lucide-react'
import { BOOKING_URL, GOLD, GOLD_MID, GOLD_PALE, GOLD_DARK } from '../lib/constants'

const EXPLORE_LINKS = [
  { label: 'Studio',         href: '#studio'    },
  { label: 'Health Bar',     href: '#health-bar' },
  { label: 'About',          href: '#about'      },
  { label: 'FAQ',            href: '#faq'        },
  { label: 'Privacy Policy', href: '#'           },
  { label: 'Terms',          href: '#'           },
]

export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      className="py-16 px-6"
      style={{ backgroundColor: GOLD_DARK }}
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-3 gap-12 md:gap-8">

          {/* Brand */}
          <div>
            <p className="font-serif font-light mb-3" style={{ fontSize: '48px', color: GOLD, lineHeight: 1 }}>
              FBM.
            </p>
            <p className="font-sans font-light text-sm mb-1" style={{ color: '#C9BBA8' }}>
              Boutique reformer pilates + health bar
            </p>
            <p className="font-sans text-sm" style={{ color: '#C9BBA8' }}>
              Uttoxeter, Staffordshire
            </p>
            <p className="font-sans italic text-sm mt-1" style={{ color: '#A09080' }}>
              Est. 2025
            </p>
          </div>

          {/* Explore */}
          <div>
            <p className="font-sans font-medium text-xs tracking-[0.18em] uppercase mb-5" style={{ color: GOLD }}>
              Explore
            </p>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      onClick={link.href !== '#' ? (e) => { e.preventDefault(); scrollTo(link.href) } : undefined}
                      className="font-sans font-light text-sm"
                      style={{ color: '#C9BBA8' }}
                      whileHover={{ color: GOLD_PALE }}
                      transition={{ duration: 0.15 }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Connect */}
          <div>
            <p className="font-sans font-medium text-xs tracking-[0.18em] uppercase mb-5" style={{ color: GOLD }}>
              Connect
            </p>
            <ul className="space-y-4">
              <li>
                <motion.a
                  href="https://instagram.com/formbymiller"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-sans font-light text-sm"
                  style={{ color: '#C9BBA8' }}
                  whileHover={{ color: GOLD_PALE }}
                  transition={{ duration: 0.15 }}
                >
                  <Instagram size={15} strokeWidth={1.5} />
                  @formbymiller
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="mailto:hello@formbymiller.co.uk"
                  className="inline-flex items-center gap-2.5 font-sans font-light text-sm"
                  style={{ color: '#C9BBA8' }}
                  whileHover={{ color: GOLD_PALE }}
                  transition={{ duration: 0.15 }}
                >
                  <Mail size={15} strokeWidth={1.5} />
                  hello@formbymiller.co.uk
                </motion.a>
              </li>
              <li className="pt-1">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans font-medium text-sm transition-opacity hover:opacity-70"
                  style={{ color: GOLD_PALE }}
                >
                  Book a class →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8" style={{ borderTop: `1px solid ${GOLD_MID}` }}>
          <p className="font-sans text-xs" style={{ color: '#7A6A58' }}>
            © 2026 Form By Miller. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}
