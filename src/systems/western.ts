import type { NumeralSystem } from './index'

export const westernSystem: NumeralSystem = {
  id: 'western',
  name: 'Western Arabic',
  description:
    'The most widely used numeral system in the world today, introduced to Europe from Arabic mathematics in the medieval period. Its origins trace to ancient India.',
  base: 10,
  origin: 'India / Arab world',
  era: '6th century CE – present',
  features: [
    'Positional base-10 system',
    'Includes zero as a placeholder digit',
    'Adopted globally through trade and colonialism',
    'Digits 0–9 derived from Brahmi script via Arabic',
  ],
  examples: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 50, 100],
  references: [
    { label: 'Hindu–Arabic numeral system — Wikipedia', url: 'https://en.wikipedia.org/wiki/Hindu%E2%80%93Arabic_numeral_system' },
    { label: 'The History of Arithmetic — Menninger, K. (1969)', url: 'https://archive.org/details/numberwordsandnu0000menn' },
    { label: 'Arabic numerals — Britannica', url: 'https://www.britannica.com/topic/Arabic-numerals' },
  ],
  canRender: (n) => Number.isInteger(n) && n >= 0,
  render: (n) => String(n),
}
