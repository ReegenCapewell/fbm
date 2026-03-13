import { CREAM_WARM } from '../../lib/constants'

export default function Divider({ className = '' }) {
  return (
    <hr
      className={`border-0 border-t ${className}`}
      style={{ borderColor: CREAM_WARM }}
    />
  )
}
