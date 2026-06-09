import { makeDigitSystem } from './makeDigitSystem'

export const persianSystem = makeDigitSystem({
  id: 'persian',
  name: 'Persian',
  description:
    'The numeral forms used in Iran, Afghanistan, and other Persian-speaking regions. Closely related to Eastern Arabic numerals but with distinct forms for 4, 5, and 6. Written within the Perso-Arabic script tradition.',
  origin: 'Persia (modern Iran)',
  era: '10th century CE – present',
  features: [
    'Used in Iran (Farsi), Dari (Afghanistan), and Pashto',
    'Differs from Eastern Arabic in the shapes of ۴ (4), ۵ (5), and ۶ (6)',
    'Positional base-10 system written within a right-to-left script',
    'Often called "Indic numerals" in Persian typographic tradition',
  ],
  references: [
    { label: 'Eastern Arabic numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Eastern_Arabic_numerals#Variants' },
    { label: 'Persian language — Britannica', url: 'https://www.britannica.com/topic/Persian-language' },
  ],
  digits: ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'],
})
