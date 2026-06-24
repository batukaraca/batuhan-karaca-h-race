import { describe, it, expect } from 'vitest'
import { generateHorses } from '@/utils/horseGenerator'
import { TOTAL_HORSES } from '@/constants/raceConfig'

describe('generateHorses', () => {
    it('generates exactly TOTAL_HORSES horses', () => {
        const horses = generateHorses()
        expect(horses).toHaveLength(TOTAL_HORSES)
    })

    it('gives each horse a unique color', () => {
        const horses = generateHorses()
        const colors = horses.map((h) => h.color)
        const uniqueColors = new Set(colors)
        expect(uniqueColors.size).toBe(horses.length)
    })

    it('gives each horse a unique id', () => {
        const horses = generateHorses()
        const ids = horses.map((h) => h.id)
        const uniqueIds = new Set(ids)
        expect(uniqueIds.size).toBe(horses.length)
    })

    it('gives each horse a condition between 30 and 100', () => {
        const horses = generateHorses()
        horses.forEach((horse) => {
            expect(horse.condition).toBeGreaterThanOrEqual(30)
            expect(horse.condition).toBeLessThanOrEqual(100)
        })
    })
})