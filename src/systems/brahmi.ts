import { createElement } from 'react'
import { makeDigitSystem } from './makeDigitSystem'

// Brahmi digits: U+11066 (0) through U+1106F (9)
// These are supplementary plane characters requiring a specific font.
const brahmiDigits = ['𑁦', '𑁧', '𑁨', '𑁩', '𑁪', '𑁫', '𑁬', '𑁭', '𑁮', '𑁯']

const base = makeDigitSystem({
  id: 'brahmi',
  name: 'Brahmi',
  description:
    'The Brahmi numeral system is among the most historically significant in the world — it is the direct ancestor of nearly all South and Southeast Asian numeral systems, and through them, of the modern Western digits (0–9). Brahmi digits have been found in cave inscriptions dating to the 3rd century BCE.',
  origin: 'Indian subcontinent',
  era: '3rd century BCE – 6th century CE',
  features: [
    'Direct ancestor of Devanagari, Bengali, Thai, Tibetan, Khmer, and dozens of other scripts',
    'Also the ultimate ancestor of Eastern Arabic and Western Arabic numerals',
    'Evidence of a positional zero in Brahmi-descended scripts dates to the 9th century CE',
    'Inscriptions found in Ashoka\'s edicts (~250 BCE) and in cave inscriptions across India',
    'The script itself ran out of use around the 6th century CE, replaced by regional descendants',
  ],
  references: [
    { label: 'Brahmi numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Brahmi_numerals' },
    { label: 'Brahmi script — Britannica', url: 'https://www.britannica.com/topic/Brahmi-writing' },
    { label: 'The History of Mathematical Notation — MacTutor', url: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Indian_numerals/' },
  ],
  digits: brahmiDigits,
})

export const brahmiSystem = {
  ...base,
  render: (n: number) =>
    createElement('span', { className: 'brahmi-glyph' },
      String(n).split('').map(ch => brahmiDigits[parseInt(ch)]).join('')
    ),
}
