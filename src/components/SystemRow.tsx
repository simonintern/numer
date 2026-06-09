import { Link } from 'react-router-dom'
import type { NumeralSystem } from '../systems'

interface Props {
  system: NumeralSystem
  numbers: number[]
}

export default function SystemRow({ system, numbers }: Props) {
  return (
    <div className="system-row">
      <Link className="system-name" to={`/system/${system.id}`}>
        {system.name}
      </Link>
      <div className="system-glyphs">
        {numbers.length === 0 ? (
          <span className="placeholder-text">Type a number above</span>
        ) : (
          numbers.map((n, i) => (
            <span key={i} className="glyph-cell">
              {system.canRender(n) ? system.render(n) : <span className="out-of-range">—</span>}
            </span>
          ))
        )}
      </div>
    </div>
  )
}
