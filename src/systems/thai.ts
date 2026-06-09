import { makeDigitSystem } from './makeDigitSystem'

export const thaiSystem = makeDigitSystem({
  id: 'thai',
  name: 'Thai',
  description:
    'The traditional numeral forms of the Thai script, still in common use in Thailand alongside Western Arabic numerals. Thai numerals appear on official documents, in religious contexts, and throughout everyday signage.',
  origin: 'Thailand (Sukhothai Kingdom)',
  era: '13th century CE – present',
  features: [
    'Derived from older Khmer numerals, which descend from Brahmi',
    'Used alongside Western numerals in modern Thailand',
    'Positional base-10 with zero (๐)',
    'Appear on Thai currency, official documents, and Buddhist calendars',
    'Thai calendar (Buddhist Era) adds 543 years to the Common Era year',
  ],
  references: [
    { label: 'Thai numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Thai_numerals' },
    { label: 'Thai script — Britannica', url: 'https://www.britannica.com/topic/Thai-language' },
  ],
  digits: ['๐', '๑', '๒', '๓', '๔', '๕', '๖', '๗', '๘', '๙'],
})
