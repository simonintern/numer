import type { NumeralSystem } from './index'

// Ethiopic numerals: additive/multiplicative system
// ፩–፱ = 1–9, ፲–፺ = 10–90, ፻ = 100, ፼ = 10000
const ones =  ['', '፩', '፪', '፫', '፬', '፭', '፮', '፯', '፰', '፱']
const tens =  ['', '፲', '፳', '፴', '፵', '፶', '፷', '፸', '፹', '፺']
const HUNDRED = '፻'
const TEN_THOUSAND = '፼'

function toEthiopic(n: number): string {
  if (n === 0) return '0' // no zero in the system

  let result = ''
  const myriads = Math.floor(n / 10000)
  n = n % 10000

  if (myriads > 0) {
    if (myriads > 1) result += toEthiopic(myriads)
    result += TEN_THOUSAND
  }

  const hundreds = Math.floor(n / 100)
  n = n % 100

  if (hundreds > 0) {
    if (hundreds > 1) result += ones[hundreds]
    result += HUNDRED
  }

  result += tens[Math.floor(n / 10)]
  result += ones[n % 10]

  return result
}

export const ethiopicSystem: NumeralSystem = {
  id: 'ethiopic',
  name: 'Ethiopic',
  description:
    'An additive numeral system used to write numbers in the Ge\'ez script of Ethiopia and Eritrea. Distinct symbols exist for 1–9, 10–90, 100, and 10,000; larger numbers are formed multiplicatively, similar in structure to Chinese numerals.',
  base: 'Additive / multiplicative (1–9, 10–90, ×100, ×10,000)',
  origin: 'Ethiopia / Eritrea',
  era: '4th century CE – present',
  features: [
    'Used in Ge\'ez, Amharic, Tigrinya, and other Ethiopic-script languages',
    'Dedicated symbols for 1–9, 10–90, 100 (፻), and 10,000 (፼)',
    'Multiplicative grouping: ፪፻ = 200, ፫፼ = 30,000',
    'No symbol for zero — the system is purely positive',
    'Still used in the Ethiopian Orthodox Church for liturgical texts and the Ethiopian calendar',
    'Ethiopia uses its own calendar with 13 months and a 7–8 year offset from the Gregorian calendar',
  ],
  examples: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 50, 100],
  references: [
    { label: 'Ethiopic numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Ethiopic_numerals' },
    { label: 'Ge\'ez script — Britannica', url: 'https://www.britannica.com/topic/Geez-language' },
  ],
  canRender: (n) => Number.isInteger(n) && n >= 1 && n <= 999999,
  render: (n) => toEthiopic(n),
}
