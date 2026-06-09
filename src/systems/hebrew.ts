import type { NumeralSystem } from './index'

// Hebrew alphabetic numerals (Gematria)
// aleph(1) bet(2) gimel(3) dalet(4) he(5) vav(6) zayin(7) het(8) tet(9)
// yod(10) kaf(20) lamed(30) mem(40) nun(50) samekh(60) ayin(70) pe(80) tsadi(90)
// qof(100) resh(200) shin(300) tav(400)
// 500–900 use tav + another letter: ת+ק=500, ת+ר=600, ת+ש=700, ת+ת=800, ת+ת+ק=900
// Special: 15 = ט״ו (not י+ה, which spells a divine name), 16 = ט״ז

const onesLetters =    ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט']
const tensLetters =    ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ']
const hundredsLetters = ['', 'ק', 'ר', 'ש', 'ת', 'תק', 'תר', 'תש', 'תת', 'תתק']

function insertGershayim(s: string): string {
  if (s.length === 0) return s
  if (s.length === 1) return s + '׳'
  return s.slice(0, -1) + '״' + s.slice(-1)
}

function toHebrew(n: number): string {
  // Special cases to avoid spelling divine names
  if (n % 100 === 15) {
    const prefix = n >= 100 ? hundredsLetters[Math.floor(n / 100)] : ''
    return insertGershayim(prefix + 'ט' + 'ו')
  }
  if (n % 100 === 16) {
    const prefix = n >= 100 ? hundredsLetters[Math.floor(n / 100)] : ''
    return insertGershayim(prefix + 'ט' + 'ז')
  }

  const h = Math.floor(n / 100) % 10
  const t = Math.floor(n / 10) % 10
  const o = n % 10

  const raw = hundredsLetters[h] + tensLetters[t] + onesLetters[o]
  return insertGershayim(raw)
}

export const hebrewSystem: NumeralSystem = {
  id: 'hebrew',
  name: 'Hebrew',
  description:
    'Hebrew uses letters of its alphabet as numerals (gematria), assigning values to each of the 22 letters. A geresh (׳) follows a single-letter number and gershayim (״) is inserted before the final letter of multi-character numbers. Notably, 15 and 16 are written as ט״ו and ט״ז rather than their natural forms, to avoid spelling abbreviations of divine names.',
  base: 'Additive (ones, tens, hundreds)',
  origin: 'Ancient Israel / Judah',
  era: '2nd century BCE – present',
  features: [
    'Twenty-two letters represent values from 1 to 400 (aleph=1 through tav=400)',
    'Values 500–900 formed by combining tav (400) with smaller letters',
    'Geresh (׳) marks single-letter numbers; gershayim (״) inserted before the final letter',
    '15 and 16 written as ט״ו and ט״ז to avoid abbreviating divine names (יה, יו)',
    'Still used in the Hebrew calendar, Torah portions, and religious texts',
    'Gematria — the practice of assigning meaning to words via their numeric sum — is derived from this system',
  ],
  examples: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 50, 100],
  references: [
    { label: 'Hebrew numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Hebrew_numerals' },
    { label: 'Gematria — Jewish Virtual Library', url: 'https://www.jewishvirtuallibrary.org/gematria' },
    { label: 'Hebrew alphabet — Britannica', url: 'https://www.britannica.com/topic/Hebrew-alphabet' },
  ],
  canRender: (n) => Number.isInteger(n) && n >= 1 && n <= 999,
  render: (n) => toHebrew(n),
}
