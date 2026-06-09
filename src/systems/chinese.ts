import type { NumeralSystem } from './index'

const digits = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
const units = ['', '十', '百', '千']
const bigUnits = ['', '万', '亿']

function toChinese(n: number): string {
  if (n === 0) return '零'

  let result = ''
  let hasZero = false
  const groups: number[] = []

  let tmp = n
  while (tmp > 0) {
    groups.push(tmp % 10000)
    tmp = Math.floor(tmp / 10000)
  }

  for (let g = groups.length - 1; g >= 0; g--) {
    const group = groups[g]
    if (group === 0) {
      hasZero = true
      continue
    }
    if (hasZero && result.length > 0) {
      result += '零'
      hasZero = false
    }

    let groupStr = ''
    let leadingZero = false
    for (let d = 3; d >= 0; d--) {
      const digit = Math.floor(group / Math.pow(10, d)) % 10
      if (digit === 0) {
        if (groupStr.length > 0) leadingZero = true
      } else {
        if (leadingZero) {
          groupStr += '零'
          leadingZero = false
        }
        if (d === 1 && digit === 1 && groupStr === '') {
          groupStr += units[d]
        } else {
          groupStr += digits[digit] + units[d]
        }
      }
    }
    result += groupStr + bigUnits[g]
  }

  return result
}

export const chineseSystem: NumeralSystem = {
  id: 'chinese',
  name: 'Chinese',
  description:
    'A decimal system using dedicated characters for digits and place-value markers. Used across China, Japan, and Korea for millennia, with formal (financial) and informal variants.',
  base: 10,
  origin: 'China',
  era: '14th century BCE – present',
  features: [
    'Dedicated characters for 0–9, plus 十(10), 百(100), 千(1000), 万(10,000)',
    'Positional but expressed multiplicatively: 二百三十四 = 2×100 + 3×10 + 4',
    'Financial "banker" variant uses complex characters to prevent forgery',
    'Shared across CJK languages with local pronunciation differences',
  ],
  examples: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 50, 100],
  references: [
    { label: 'Chinese numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Chinese_numerals' },
    { label: 'Chinese Numbers — Omniglot', url: 'https://www.omniglot.com/language/numbers/mandarin.htm' },
    { label: 'Number Systems of the World — UCLA Language Materials Project', url: 'https://archive.org/details/numeralsystems00conk' },
  ],
  canRender: (n) => Number.isInteger(n) && n >= 0 && n <= 99999999,
  render: (n) => toChinese(n),
}
