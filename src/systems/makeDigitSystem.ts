import type { NumeralSystem } from './index'

export interface DigitSystemDef {
  id: string
  name: string
  description: string
  origin: string
  era: string
  features: string[]
  references: { label: string; url: string }[]
  digits: string[] // index 0–9
  zeroLabel?: string // override "0" display if zero isn't used
}

export function makeDigitSystem(def: DigitSystemDef): NumeralSystem {
  function convert(n: number): string {
    return String(n)
      .split('')
      .map((ch) => def.digits[parseInt(ch)])
      .join('')
  }

  return {
    id: def.id,
    name: def.name,
    description: def.description,
    base: 10,
    origin: def.origin,
    era: def.era,
    features: def.features,
    references: def.references,
    examples: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 50, 100],
    canRender: (n) => Number.isInteger(n) && n >= 0,
    render: (n) => convert(n),
  }
}
