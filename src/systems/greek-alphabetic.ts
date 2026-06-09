import type { NumeralSystem } from './index'

// Greek alphabetic numerals (Milesian/Ionic system)
// ones: α β γ δ ε ϛ ζ η θ  (1–9, using stigma ϛ for 6)
// tens: ι κ λ μ ν ξ ο π ϙ  (10–90, using koppa ϙ for 90)
// hundreds: ρ σ τ υ φ χ ψ ω ϡ (100–900, using sampi ϡ for 900)
// Thousands: ͵ prefix before the letter (͵α = 1000)
// Numbers marked with ʹ (keraia) after the last character

const ones =     ['', 'α', 'β', 'γ', 'δ', 'ε', 'ϛ', 'ζ', 'η', 'θ']
const tens =     ['', 'ι', 'κ', 'λ', 'μ', 'ν', 'ξ', 'ο', 'π', 'ϙ']
const hundreds = ['', 'ρ', 'σ', 'τ', 'υ', 'φ', 'χ', 'ψ', 'ω', 'ϡ']

function toGreekAlphabetic(n: number): string {
  let result = ''

  const thousands = Math.floor(n / 1000)
  const h = Math.floor((n % 1000) / 100)
  const t = Math.floor((n % 100) / 10)
  const o = n % 10

  if (thousands > 0) {
    result += '͵' + ones[thousands]
  }
  result += hundreds[h] + tens[t] + ones[o]
  result += 'ʹ'

  return result
}

export const greekAlphabeticSystem: NumeralSystem = {
  id: 'greek-alphabetic',
  name: 'Greek Alphabetic',
  description:
    'The Greek alphabetic numeral system (also called Milesian or Ionic numerals) assigns numeric values to letters of the Greek alphabet, including three archaic letters — stigma (ϛ), koppa (ϙ), and sampi (ϡ) — that fell out of general use. Numbers are marked with a keraia (ʹ) and thousands with a lower left stroke (͵).',
  base: 'Additive (ones, tens, hundreds)',
  origin: 'Ancient Greece',
  era: '5th century BCE – Byzantine period',
  features: [
    'Twenty-seven symbols: 24 Greek letters plus three archaic letters (ϛ, ϙ, ϡ)',
    'Keraia (ʹ) appended to distinguish numbers from words',
    'Thousands marked with ͵ prefixed to the digit letter',
    'Range of 1–9999 in standard form; larger via multiplicative extensions',
    'Used throughout the ancient and medieval Greek-speaking world, including the Byzantine Empire',
    'Still used today for chapter/section numbering in the Greek Orthodox Church',
  ],
  examples: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 50, 100],
  references: [
    { label: 'Greek numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Greek_numerals' },
    { label: 'Greek numerals — MacTutor History of Mathematics', url: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Greek_numbers/' },
  ],
  canRender: (n) => Number.isInteger(n) && n >= 1 && n <= 9999,
  render: (n) => toGreekAlphabetic(n),
}
