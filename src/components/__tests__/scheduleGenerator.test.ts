import { describe, it, expect } from 'vitest'
import { generateSchedule } from '@/utils/scheduleGenerator'
import { generateHorses } from '@/utils/horseGenerator'
import {
    TOTAL_ROUNDS,
    HORSES_PER_ROUND,
    ROUND_DISTANCES,
} from '@/constants/raceConfig'

describe('generateSchedule', () => {
    it('creates exactly TOTAL_ROUNDS rounds', () => {
        const horses = generateHorses()
        const schedule = generateSchedule(horses)
        expect(schedule).toHaveLength(TOTAL_ROUNDS)
    })

    it('puts HORSES_PER_ROUND horses in each round', () => {
        const horses = generateHorses()
        const schedule = generateSchedule(horses)
        schedule.forEach((round) => {
            expect(round.horses).toHaveLength(HORSES_PER_ROUND)
        })
    })

    it('assigns round distances in the correct order', () => {
        const horses = generateHorses()
        const schedule = generateSchedule(horses)
        schedule.forEach((round, index) => {
            expect(round.distance).toBe(ROUND_DISTANCES[index])
        })
    })

    it('numbers rounds starting from 1 in order', () => {
        const horses = generateHorses()
        const schedule = generateSchedule(horses)
        schedule.forEach((round, index) => {
            expect(round.roundNumber).toBe(index + 1)
        })
    })

    it('selects distinct horses within each round (no duplicates)', () => {
        const horses = generateHorses()
        const schedule = generateSchedule(horses)
        schedule.forEach((round) => {
            const ids = round.horses.map((h) => h.id)
            const uniqueIds = new Set(ids)
            expect(uniqueIds.size).toBe(round.horses.length)
        })
    })

    it('starts each round with an empty results list', () => {
        const horses = generateHorses()
        const schedule = generateSchedule(horses)
        schedule.forEach((round) => {
            expect(round.results).toHaveLength(0)
        })
    })
})