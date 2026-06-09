import { createElement } from 'react'
import type { NumeralSystem } from './index'

// Cistercian numerals: a single vertical staff with strokes in 4 quadrants
// Top-right = units (1-9), top-left = tens (10-90)
// Bottom-right = hundreds (100-900), bottom-left = thousands (1000-9000)
//
// The staff runs vertically through the center.
// Each quadrant encodes a value 1-9 via a specific stroke pattern.

const W = 60
const H = 80
const cx = W / 2
const topY = 10
const midY = H / 2
const botY = H - 10
const armLen = cx - 6  // horizontal arm length from center

// Strokes for digits 1–9 in the "top-right" quadrant (canonical orientation)
// Coordinates relative to (cx, topY) with positive x going right, positive y going down
type Stroke = [number, number, number, number]  // [x1, y1, x2, y2] relative to cx, topY

const unitStrokes: Record<number, Stroke[]> = {
  1: [[0, 0, armLen, 0]],
  2: [[0, midY - topY, armLen, midY - topY]],
  3: [[0, 0, armLen, midY - topY]],
  4: [[armLen, 0, 0, midY - topY]],
  5: [[0, 0, armLen, 0], [armLen, 0, 0, midY - topY]],
  6: [[armLen, 0, armLen, midY - topY]],
  7: [[0, 0, armLen, 0], [armLen, 0, armLen, midY - topY]],
  8: [[0, 0, armLen, 0], [armLen, 0, armLen, midY - topY], [0, midY - topY, armLen, midY - topY]],
  9: [[0, 0, armLen, 0], [0, midY - topY, armLen, midY - topY]],
}

// Transform strokes for each quadrant
// top-right: as-is (from cx,topY, right/down)
// top-left: mirror x (from cx,topY, left/down)
// bottom-right: mirror y (from cx,botY, right/up)
// bottom-left: mirror both (from cx,botY, left/up)

function transformStroke(stroke: Stroke, quadrant: 'tr' | 'tl' | 'br' | 'bl'): Stroke {
  let [x1, y1, x2, y2] = stroke
  const ox = cx
  const oy = quadrant.startsWith('t') ? topY : botY
  const mx = quadrant.endsWith('l') ? -1 : 1
  const my = quadrant.startsWith('b') ? -1 : 1
  return [ox + mx * x1, oy + my * y1, ox + mx * x2, oy + my * y2]
}

function renderCistercian(n: number) {
  const units = n % 10
  const tens = Math.floor(n / 10) % 10
  const hundreds = Math.floor(n / 100) % 10
  const thousands = Math.floor(n / 1000) % 10

  const lines: React.ReactNode[] = []

  // Vertical staff
  lines.push(
    createElement('line', {
      key: 'staff',
      x1: cx, y1: topY, x2: cx, y2: botY,
      stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round',
    })
  )

  const addStrokes = (digit: number, quadrant: 'tr' | 'tl' | 'br' | 'bl') => {
    if (digit === 0) return
    const strokes = unitStrokes[digit]
    strokes.forEach((s, i) => {
      const [x1, y1, x2, y2] = transformStroke(s, quadrant)
      lines.push(
        createElement('line', {
          key: `${quadrant}-${i}`,
          x1, y1, x2, y2,
          stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round',
        })
      )
    })
  }

  addStrokes(units, 'tr')
  addStrokes(tens, 'tl')
  addStrokes(hundreds, 'br')
  addStrokes(thousands, 'bl')

  return createElement(
    'svg',
    { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: { display: 'inline-block' } },
    ...lines
  )
}

export const cistercianSystem: NumeralSystem = {
  id: 'cistercian',
  name: 'Cistercian',
  description:
    'A remarkably compact numeral system invented by medieval Cistercian monks around the 13th century. A single glyph built on a vertical staff can represent any number from 1 to 9999 by adding strokes to four quadrants.',
  base: 'Composite (units, tens, hundreds, thousands per quadrant)',
  origin: 'Western Europe (Cistercian monasteries)',
  era: '13th–15th century CE',
  features: [
    'Single glyph represents 1–9999',
    'Vertical staff with four quadrants: top-right (1s), top-left (10s), bottom-right (100s), bottom-left (1000s)',
    'Each quadrant uses one of nine stroke configurations',
    'Spatially efficient — entire number encoded in minimal ink',
    'Used in manuscripts to number pages and chapters',
  ],
  examples: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 50, 100],
  references: [
    { label: 'Cistercian numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Cistercian_numerals' },
    { label: 'Medieval Cistercian Numerals — David A. King (2001), Springer', url: 'https://link.springer.com/article/10.1007/BF02698633' },
    { label: 'The Ciphers of the Monks — David A. King (2001), Franz Steiner Verlag', url: 'https://www.worldcat.org/title/ciphers-of-the-monks/oclc/47009955' },
  ],
  canRender: (n) => Number.isInteger(n) && n >= 1 && n <= 9999,
  render: renderCistercian,
}
