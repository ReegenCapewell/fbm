// ─── Booking link ─────────────────────────────────────────────────────────────
export const BOOKING_URL = 'https://momence.com/u/form-by-miller-GQdoEJ'

// ─── Brand colour tokens ──────────────────────────────────────────────────────
export const GOLD       = '#8B6000'
export const GOLD_DARK  = '#3D2B00'
export const GOLD_MID   = '#5C4200'
export const GOLD_PALE  = '#F5EDD6'
export const CREAM      = '#FAF9F6'
export const CREAM_SOFT = '#F2EDE4'
export const CREAM_WARM = '#E8DFD0'
export const INK        = '#1E1A14'
export const STONE      = '#7A7268'

// ─── Shared Motion variants ───────────────────────────────────────────────────
export const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

export const fadeUpDelay = (delay = 0) => ({
  hidden:  { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
  },
})
