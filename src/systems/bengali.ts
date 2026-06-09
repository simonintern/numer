import { makeDigitSystem } from './makeDigitSystem'

export const bengaliSystem = makeDigitSystem({
  id: 'bengali',
  name: 'Bengali',
  description:
    'The numeral forms of the Bengali script, used to write Bengali (the sixth most spoken language in the world), Assamese, and several other languages of eastern South Asia and Bangladesh.',
  origin: 'Bengal (modern Bangladesh and West Bengal, India)',
  era: '11th century CE – present',
  features: [
    'Used in Bangladesh and the Indian state of West Bengal',
    'Bengali is spoken by ~230 million people, making it the sixth most spoken language globally',
    'Descendant of Brahmi via the eastern Gupta branch',
    'Positional base-10 with zero (০)',
  ],
  references: [
    { label: 'Bengali alphabet — Wikipedia', url: 'https://en.wikipedia.org/wiki/Bengali_alphabet#Numerals' },
    { label: 'Bengali language — Britannica', url: 'https://www.britannica.com/topic/Bengali-language' },
  ],
  digits: ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'],
})
