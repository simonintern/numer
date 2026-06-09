import type { ReactNode } from 'react'

export interface NumeralSystem {
  id: string
  name: string
  description: string
  base: number | string
  origin: string
  era: string
  features: string[]
  examples: number[]
  references: { label: string; url: string }[]
  canRender: (n: number) => boolean
  render: (n: number) => ReactNode
}

import { westernSystem } from './western'
import { easternArabicSystem } from './eastern-arabic'
import { persianSystem } from './persian'
import { romanSystem } from './roman'
import { chineseSystem } from './chinese'
import { devanagariSystem } from './devanagari'
import { bengaliSystem } from './bengali'
import { thaiSystem } from './thai'
import { tibetanSystem } from './tibetan'
import { khmerSystem } from './khmer'
import { myanmarSystem } from './myanmar'
import { mongolianSystem } from './mongolian'
import { tamilSystem } from './tamil'
import { ethiopicSystem } from './ethiopic'
import { greekAlphabeticSystem } from './greek-alphabetic'
import { hebrewSystem } from './hebrew'
import { gothicSystem } from './gothic'
import { brahmiSystem } from './brahmi'
import { mayaSystem } from './maya'
import { cistercianSystem } from './cistercian'

export const systems: NumeralSystem[] = [
  westernSystem,
  easternArabicSystem,
  persianSystem,
  devanagariSystem,
  bengaliSystem,
  thaiSystem,
  tibetanSystem,
  khmerSystem,
  myanmarSystem,
  mongolianSystem,
  tamilSystem,
  chineseSystem,
  romanSystem,
  greekAlphabeticSystem,
  hebrewSystem,
  gothicSystem,
  brahmiSystem,
  ethiopicSystem,
  mayaSystem,
  cistercianSystem,
]
