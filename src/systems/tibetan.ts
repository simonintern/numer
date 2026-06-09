import { makeDigitSystem } from './makeDigitSystem'

export const tibetanSystem = makeDigitSystem({
  id: 'tibetan',
  name: 'Tibetan',
  description:
    'The numeral forms used in the Tibetan script, which serves as the writing system for Tibetan, Dzongkha (Bhutan), and related Himalayan languages. Tibetan numerals appear in religious texts, astronomical calculations, and traditional medicine manuscripts.',
  origin: 'Tibet / Himalayan region',
  era: '7th century CE – present',
  features: [
    'Tibetan script was created in the 7th century CE, adapted from an Indic script',
    'Used in Tibet, Bhutan, parts of India (Ladakh, Sikkim) and Nepal',
    'Positional base-10 with zero (༠)',
    'Extensively used in Buddhist astronomical and astrological texts',
    'Distinct circular forms with a characteristic visual style',
  ],
  references: [
    { label: 'Tibetan numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Tibetan_numerals' },
    { label: 'Tibetan script — Britannica', url: 'https://www.britannica.com/topic/Tibetan-script' },
  ],
  digits: ['༠', '༡', '༢', '༣', '༤', '༥', '༦', '༧', '༨', '༩'],
})
