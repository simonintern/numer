import { makeDigitSystem } from './makeDigitSystem'

export const easternArabicSystem = makeDigitSystem({
  id: 'eastern-arabic',
  name: 'Eastern Arabic',
  description:
    'The numeral forms used across much of the Arabic-speaking world, including Egypt, Sudan, and the Middle East. These are the original "Arabic" numerals — the Western forms (0–9) are actually derived from a later Western adaptation of this script.',
  origin: 'Arab world / Persia',
  era: '9th century CE – present',
  features: [
    'Standard in Egypt, Saudi Arabia, and much of the Arab world',
    'Positional base-10, right-to-left text direction but digits read left-to-right',
    'The Western numerals (0–9) are descendants of a Western adaptation of these forms',
    'Zero (٠) resembles a small dot rather than an oval',
  ],
  references: [
    { label: 'Eastern Arabic numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Eastern_Arabic_numerals' },
    { label: 'Arabic numerals — Britannica', url: 'https://www.britannica.com/topic/Arabic-numerals' },
  ],
  digits: ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'],
})
