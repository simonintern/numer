import { makeDigitSystem } from './makeDigitSystem'

export const khmerSystem = makeDigitSystem({
  id: 'khmer',
  name: 'Khmer',
  description:
    'The numeral forms of the Khmer script, the writing system of Cambodia. Khmer numerals were historically influential across mainland Southeast Asia and are the ancestors of Thai and Lao numerals.',
  origin: 'Cambodia (Khmer Empire)',
  era: '7th century CE – present',
  features: [
    'Among the oldest numeral systems in Southeast Asia with a positional zero',
    'Ancestor of Thai, Lao, and other mainland Southeast Asian numeral systems',
    'Used in the Khmer Empire (802–1431 CE), one of the largest empires in Southeast Asian history',
    'Positional base-10 with zero (០)',
    'Still used officially in Cambodia alongside Western numerals',
  ],
  references: [
    { label: 'Khmer numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Khmer_numerals' },
    { label: 'Khmer script — Britannica', url: 'https://www.britannica.com/topic/Khmer-language' },
  ],
  digits: ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'],
})
