import type { Horse } from '@/types'
import { TOTAL_HORSES, HORSE_COLORS, HORSE_NAMES } from '@/constants/raceConfig'

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function generateHorses(): Horse[] {
  const horses: Horse[] = []

  for (let i = 0; i < TOTAL_HORSES; i++) {
    horses.push({
      id: i + 1,
      name: HORSE_NAMES[i] ?? `Horse ${i + 1}`,
      color: HORSE_COLORS[i] ?? 'black',
      condition: randomInt(30, 100),
    })
  }

  return horses
}