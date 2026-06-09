import { makeDigitSystem } from './makeDigitSystem'

export const devanagariSystem = makeDigitSystem({
  id: 'devanagari',
  name: 'Devanagari',
  description:
    'The numeral forms of the Devanagari script, used to write Hindi, Sanskrit, Marathi, Nepali, and many other South Asian languages. These digits descend directly from the Brahmi numerals and are ancestral to both Eastern Arabic and Western Arabic (0–9) numerals.',
  origin: 'Indian subcontinent',
  era: '1st millennium CE – present',
  features: [
    'Used across Hindi, Sanskrit, Marathi, Nepali, and other Devanagari-script languages',
    'Direct descendant of Brahmi numerals (~3rd century BCE)',
    'One of the direct ancestors of modern Western numerals via the Arabic transmission',
    'Positional base-10 with zero (०)',
  ],
  references: [
    { label: 'Devanagari numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Devanagari_numerals' },
    { label: 'Devanagari script — Britannica', url: 'https://www.britannica.com/topic/Devanagari-script' },
  ],
  digits: ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'],
})
