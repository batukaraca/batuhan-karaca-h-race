import type { Horse, Round } from '@/types'
import { ROUND_DISTANCES, HORSES_PER_ROUND } from '@/constants/raceConfig'


function pickRandomHorses(horses: Horse[], count: number): Horse[] {
  const shuffled = [...horses]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!]
  }
  return shuffled.slice(0, count)
}

export function generateSchedule(allHorses: Horse[]): Round[] {
  return ROUND_DISTANCES.map((distance, index) => ({
    roundNumber: index + 1,
    distance,
    horses: pickRandomHorses(allHorses, HORSES_PER_ROUND),
    results: [],
  }))
}