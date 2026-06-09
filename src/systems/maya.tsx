import { createElement } from 'react'
import type { NumeralSystem } from './index'

// Renders a single Maya vigesimal digit (0–19) as SVG
function MayaDigit({ value, size = 40 }: { value: number; size?: number }) {
  const bars = Math.floor(value / 5)
  const dots = value % 5

  const dotR = size * 0.09
  const barH = size * 0.1
  const barW = size * 0.7
  const cx = size / 2

  const elements: React.ReactNode[] = []

  if (value === 0) {
    // Shell / egg shape for zero
    elements.push(
      createElement('ellipse', {
        key: 'shell',
        cx,
        cy: size / 2,
        rx: size * 0.32,
        ry: size * 0.22,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: size * 0.055,
      }),
      createElement('ellipse', {
        key: 'shell-inner',
        cx,
        cy: size / 2 + size * 0.06,
        rx: size * 0.14,
        ry: size * 0.09,
        fill: 'currentColor',
      })
    )
  } else {
    // Dots at top
    const totalDotHeight = dotR * 2
    const dotSpacing = size * 0.22
    const dotStartX = cx - ((dots - 1) * dotSpacing) / 2
    const dotY = size * 0.2

    for (let d = 0; d < dots; d++) {
      elements.push(
        createElement('circle', {
          key: `dot-${d}`,
          cx: dotStartX + d * dotSpacing,
          cy: dotY,
          r: dotR,
          fill: 'currentColor',
        })
      )
    }

    // Bars below dots
    const barStartY = (dots > 0 ? totalDotHeight + size * 0.28 : size * 0.2)
    for (let b = 0; b < bars; b++) {
      elements.push(
        createElement('rect', {
          key: `bar-${b}`,
          x: cx - barW / 2,
          y: barStartY + b * (barH + size * 0.07),
          width: barW,
          height: barH,
          rx: barH / 2,
          fill: 'currentColor',
        })
      )
    }
  }

  return createElement('svg', {
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`,
    style: { display: 'inline-block' },
  }, ...elements)
}

// Convert to base-20 positional digits (least significant first)
function toBase20Digits(n: number): number[] {
  if (n === 0) return [0]
  const digits: number[] = []
  while (n > 0) {
    digits.push(n % 20)
    n = Math.floor(n / 20)
  }
  return digits.reverse()
}

function renderMaya(n: number) {
  const digits = toBase20Digits(n)
  return createElement(
    'span',
    { style: { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4 } },
    ...digits.map((d, i) =>
      createElement(MayaDigit, { key: i, value: d, size: 40 })
    )
  )
}

export const mayaSystem: NumeralSystem = {
  id: 'maya',
  name: 'Maya',
  description:
    'A vigesimal (base-20) positional numeral system developed independently by the ancient Maya. One of the few ancient systems to include a true zero, represented by a shell glyph.',
  base: 20,
  origin: 'Mesoamerica (Maya civilization)',
  era: '~4th century BCE – 16th century CE',
  features: [
    'Base-20 (vigesimal) positional system',
    'Three symbols: dot (1), bar (5), shell (0)',
    'Digits stack vertically, highest position on top',
    'Independently invented zero — one of only three civilizations to do so',
    'Used in Maya calendar calculations spanning millions of years',
  ],
  examples: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 50, 100],
  references: [
    { label: 'Maya numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Maya_numerals' },
    { label: 'The Ancient Maya — Coe, M.D. (2011), Thames & Hudson', url: 'https://www.worldcat.org/title/ancient-maya/oclc/755081785' },
    { label: 'Maya Mathematics — MacTutor History of Mathematics', url: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Mayan_mathematics/' },
    { label: 'Zero in Mesoamerican cultures — MacTutor', url: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Zero/' },
  ],
  canRender: (n) => Number.isInteger(n) && n >= 0 && n <= 7999,
  render: renderMaya,
}
