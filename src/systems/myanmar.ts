import { makeDigitSystem } from './makeDigitSystem'

export const myanmarSystem = makeDigitSystem({
  id: 'myanmar',
  name: 'Myanmar',
  description:
    'The numeral forms of the Myanmar (Burmese) script, used throughout Myanmar and by the Burmese-speaking diaspora. The script descends from Mon, which in turn descends from a southern Brahmi tradition.',
  origin: 'Myanmar (Burma)',
  era: '11th century CE – present',
  features: [
    'Myanmar script was developed from the Mon script around the 11th century CE',
    'Positional base-10 with zero (၀)',
    'Used officially in Myanmar alongside Western numerals',
    'Rounded letterforms reflect the tradition of writing on palm leaves with a stylus',
    'The Mon people, from whom the script descends, have one of the oldest literate cultures in Southeast Asia',
  ],
  references: [
    { label: 'Burmese numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Burmese_numerals' },
    { label: 'Myanmar script — Britannica', url: 'https://www.britannica.com/topic/Burmese-language' },
  ],
  digits: ['၀', '၁', '၂', '၃', '၄', '၅', '၆', '၇', '၈', '၉'],
})
