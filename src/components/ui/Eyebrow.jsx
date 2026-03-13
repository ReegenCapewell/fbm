import { GOLD, GOLD_PALE } from '../../lib/constants'

export default function Eyebrow({ children, light = false }) {
  return (
    <p
      className="text-xs font-sans font-medium tracking-[0.2em] uppercase mb-4"
      style={{ color: light ? GOLD_PALE : GOLD }}
    >
      {children}
    </p>
  )
}
