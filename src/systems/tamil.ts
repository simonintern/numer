import type { NumeralSystem } from './index'

// Tamil traditional numerals
// Digits 0–9: ௦ ௧ ௨ ௩ ௪ ௫ ௬ ௭ ௮ ௯
// Special symbols: ௰ (10), ௱ (100), ௲ (1000)
// Traditional rendering uses multiplicative grouping for the special symbols

const digits = ['௦', '௧', '௨', '௩', '௪', '௫', '௬', '௭', '௮', '௯']
const TEN = '௰'
const HUNDRED = '௱'
const THOUSAND = '௲'

function toTraditionalTamil(n: number): string {
  if (n === 0) return digits[0]
  if (n < 10) return digits[n]

  let result = ''

  const thousands = Math.floor(n / 1000)
  if (thousands > 0) {
    result += (thousands > 1 ? digits[thousands] : '') + THOUSAND
    n %= 1000
  }

  const hundreds = Math.floor(n / 100)
  if (hundreds > 0) {
    result += (hundreds > 1 ? digits[hundreds] : '') + HUNDRED
    n %= 100
  }

  const tens = Math.floor(n / 10)
  if (tens > 0) {
    result += (tens > 1 ? digits[tens] : '') + TEN
    n %= 10
  }

  if (n > 0) result += digits[n]

  return result
}

export const tamilSystem: NumeralSystem = {
  id: 'tamil',
  name: 'Tamil',
  description:
    'The traditional Tamil numeral system uses dedicated digit symbols for 0–9 and special glyphs for 10, 100, and 1000, which combine multiplicatively to form larger numbers. Tamil has one of the longest literary traditions of any living language, with inscriptions dating to the 3rd century BCE.',
  base: 'Multiplicative-additive (with special symbols for 10, 100, 1000)',
  origin: 'Tamil Nadu, India / Sri Lanka',
  era: '3rd century BCE – present',
  features: [
    'Dedicated symbols for 10 (௰), 100 (௱), and 1000 (௲)',
    'Larger numbers formed multiplicatively: ௨௱ = 200, ௩௲ = 3000',
    'Tamil is one of the classical languages of India, with over 2000 years of literary history',
    'Modern Tamil uses Western numerals in everyday contexts; traditional forms appear in formal and religious texts',
    'The Tamil script is an abugida — each consonant carries an inherent vowel',
  ],
  examples: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 50, 100],
  references: [
    { label: 'Tamil numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Tamil_numerals' },
    { label: 'Tamil language — Britannica', url: 'https://www.britannica.com/topic/Tamil-language' },
  ],
  canRender: (n) => Number.isInteger(n) && n >= 0 && n <= 9999,
  render: (n) => toTraditionalTamil(n),
}
