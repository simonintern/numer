import { createElement } from 'react'
import type { NumeralSystem } from './index'

const ones =     ['', '𐌰', '𐌱', '𐌲', '𐌳', '𐌴', '𐌵', '𐌶', '𐌷', '𐌸']
const tens =     ['', '𐌹', '𐌺', '𐌻', '𐌼', '𐌽', '𐌾', '𐌿', '𐍀', '𐍁']
const hundreds = ['', '𐍂', '𐍃', '𐍄', '𐍅', '𐍆', '𐍇', '𐍈', '𐍉', '𐍊']

function toGothic(n: number): string {
  const h = Math.floor(n / 100) % 10
  const t = Math.floor(n / 10) % 10
  const o = n % 10
  return `•${hundreds[h]}${tens[t]}${ones[o]}•`
}

export const gothicSystem: NumeralSystem = {
  id: 'gothic',
  name: 'Gothic',
  description:
    'A numeral system based on the Gothic alphabet created by Bishop Wulfila in the 4th century AD to transcribe the Bible into Gothic. Inspired by Greek numerals, each of the ones, tens, and hundreds places has nine corresponding Gothic letters. Numbers are traditionally bordered by dots to distinguish them from surrounding text.',
  base: 10,
  origin: 'Gothic (Visigothic territory, Eastern Europe)',
  era: '4th century CE',
  features: [
    'Based on the Gothic alphabet devised by Bishop Wulfila (~311–383 CE)',
    'Inspired by the Greek alphabetic numeral tradition',
    'Separate letters for ones (1–9), tens (10–90), and hundreds (100–900)',
    'Range of 1–999; no symbol for zero',
    'Numbers bordered by dots (•) to distinguish them from alphabetic text',
    'Written left to right: hundreds, then tens, then ones',
  ],
  examples: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 50, 100],
  references: [
    { label: 'Gothic alphabet — Wikipedia', url: 'https://en.wikipedia.org/wiki/Gothic_alphabet' },
    { label: 'Gothic numerals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Gothic_numerals' },
    { label: 'Wulfila and the Gothic Bible — Britannica', url: 'https://www.britannica.com/biography/Ulfilas' },
    { label: 'gothic-numbers converter — samfromcadott (GitHub)', url: 'https://github.com/samfromcadott/gothic-numbers' },
  ],
  canRender: (n) => Number.isInteger(n) && n >= 1 && n <= 999,
  render: (n) => createElement('span', { className: 'gothic-glyph' }, toGothic(n)),
}
