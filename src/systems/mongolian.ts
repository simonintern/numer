import { makeDigitSystem } from './makeDigitSystem'

export const mongolianSystem = makeDigitSystem({
  id: 'mongolian',
  name: 'Mongolian',
  description:
    'The numeral forms of the traditional Mongolian script, written vertically from top to bottom. The script has been used since the 13th century and is still the official script of Inner Mongolia (China), while Mongolia itself primarily uses Cyrillic today.',
  origin: 'Mongolia',
  era: '13th century CE – present',
  features: [
    'Traditional Mongolian script runs vertically, top to bottom, left to right',
    'Created for Genghis Khan\'s empire in the early 13th century, adapted from Uyghur script',
    'Positional base-10 with zero (᠐)',
    'Still the official script in Inner Mongolia (China)',
    'Mongolia switched to Cyrillic script in 1941 under Soviet influence',
  ],
  references: [
    { label: 'Mongolian numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Mongolian_numerals' },
    { label: 'Mongolian script — Britannica', url: 'https://www.britannica.com/topic/Mongol-script' },
  ],
  digits: ['᠐', '᠑', '᠒', '᠓', '᠔', '᠕', '᠖', '᠗', '᠘', '᠙'],
})
