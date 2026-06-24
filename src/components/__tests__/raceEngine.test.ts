import { describe, it, expect } from 'vitest'
import { simulateRace } from '@/utils/raceEngine'
import type { Horse } from '@/types'

function makeHorses(conditions: number[]): Horse[] {
    return conditions.map((condition, index) => ({
        id: index + 1,
        name: `Horse ${index + 1}`,
        color: '#000000',
        condition,
    }))
}

describe('simulateRace', () => {
    it('returns a result entry for every horse', () => {
        const horses = makeHorses([50, 60, 70])
        const sim = simulateRace(horses, 1200)
        expect(sim.result).toHaveLength(horses.length)
    })

    it('assigns positions starting from 1 in order', () => {
        const horses = makeHorses([50, 60, 70])
        const sim = simulateRace(horses, 1200)
        sim.result.forEach((entry, index) => {
            expect(entry.position).toBe(index + 1)
        })
    })

    it('produces a timing record for every horse', () => {
        const horses = makeHorses([50, 60, 70])
        const sim = simulateRace(horses, 1200)
        expect(sim.timings).toHaveLength(horses.length)
    })

    it('lets a high-condition horse usually beat a much lower one', () => {
        const horses = makeHorses([100, 30])
        let strongWins = 0
        const runs = 50

        for (let i = 0; i < runs; i++) {
            const sim = simulateRace(horses, 2200)
            const winnerId = sim.result[0]!.horse.id
            if (winnerId === 1) strongWins++
        }

        // The strong horse should win the large majority of runs.
        expect(strongWins).toBeGreaterThan(runs / 2)
    })
})