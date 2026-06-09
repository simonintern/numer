import type { NumeralSystem } from './index'

function toRoman(n: number): string {
  const vals = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1]
  const syms = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I']
  let result = ''
  for (let i = 0; i < vals.length; i++) {
    while (n >= vals[i]) {
      result += syms[i]
      n -= vals[i]
    }
  }
  return result
}

export const romanSystem: NumeralSystem = {
  id: 'roman',
  name: 'Roman',
  description:
    'An additive and subtractive numeral system used throughout the Roman Empire and persisting in formal contexts — clocks, outlines, Super Bowls — to this day.',
  base: 'Additive (I, V, X, L, C, D, M)',
  origin: 'Ancient Rome',
  era: '3rd century BCE – present',
  features: [
    'Seven letters: I (1), V (5), X (10), L (50), C (100), D (500), M (1000)',
    'Subtractive notation: IV = 4, IX = 9, XL = 40, etc.',
    'No zero; no easy way to represent fractions or large numbers',
    'Standard form caps at 3999 (MMMCMXCIX)',
  ],
  examples: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 50, 100],
  references: [
    { label: 'Roman numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Roman_numerals' },
    { label: 'Roman Numerals — Britannica', url: 'https://www.britannica.com/topic/Roman-numeral' },
    { label: 'The Roman Number System — MacTutor History of Mathematics', url: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Roman_numerals/' },
  ],
  canRender: (n) => Number.isInteger(n) && n >= 1 && n <= 3999,
  render: (n) => toRoman(n),
}
