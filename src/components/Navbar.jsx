import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, MapPin } from 'lucide-react'
import { BOOKING_URL, GOLD, GOLD_DARK, CREAM, CREAM_WARM, CREAM_SOFT, INK, STONE } from '../lib/constants'
import Divider from './ui/Divider'

const NAV_LINKS = [
  { label: 'Studio',     href: '#studio'    },
  { label: 'Health Bar', href: '#health-bar' },
  { label: 'About',      href: '#about'      },
  { label: 'FAQ',        href: '#faq'        },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const scrollTo = (href) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? CREAM : 'transparent',
          borderBottom: scrolled ? `1px solid ${CREAM_WARM}` : 'none',
        }}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">

          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); scrollTo('#hero') }}
            className="font-serif font-light text-3xl lg:text-4xl leading-none select-none"
            style={{ color: GOLD }}
            aria-label="Form By Miller — home"
          >
            FBM.
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                className="font-sans font-normal text-sm transition-opacity duration-200 hover:opacity-70"
                style={{ color: scrolled ? INK : CREAM }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <motion.a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 font-sans font-medium text-sm px-5 py-2.5 text-white rounded-sm"
            style={{ backgroundColor: GOLD }}
            whileHover={{ backgroundColor: GOLD_DARK }}
            transition={{ duration: 0.2 }}
          >
            Book a Class
          </motion.a>

          <button
            className="lg:hidden p-2 -mr-2 transition-opacity hover:opacity-70"
            style={{ color: scrolled ? INK : CREAM }}
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col"
            style={{ backgroundColor: CREAM_SOFT }}
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-modal="true"
          >
            <div className="flex justify-between items-center px-6 pt-5 pb-4">
              <span className="font-serif font-light text-3xl" style={{ color: GOLD }}>FBM.</span>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 -mr-2 transition-opacity hover:opacity-60"
                style={{ color: INK }}
                aria-label="Close navigation menu"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            <Divider />

            <nav className="flex flex-col px-8 pt-10 gap-2" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                  className="font-serif font-light text-5xl py-3 border-b"
                  style={{ color: INK, borderColor: CREAM_WARM }}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ opacity: 0.6 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="px-8 mt-10">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center font-sans font-medium text-base py-4 text-white rounded-sm"
                style={{ backgroundColor: GOLD }}
              >
                Book a Class
              </a>
            </div>

            <div className="px-8 mt-auto pb-10 flex items-center gap-2" style={{ color: STONE }}>
              <MapPin size={14} strokeWidth={1.5} />
              <span className="font-sans text-sm">Uttoxeter, Staffordshire</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
