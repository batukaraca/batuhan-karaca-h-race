import type { Horse, RaceResultEntry } from '@/types'
import { SEGMENT_LENGTH } from '@/constants/raceConfig'

export interface HorseTiming {
    horseId: number
    totalTime: number
}

export interface RaceSimulation {
    timings: HorseTiming[]
    result: RaceResultEntry[]
}

export function simulateRace(horses: Horse[], distance: number): RaceSimulation {
    const segmentCount = distance / SEGMENT_LENGTH

    const horseData = horses.map((horse) => {
        let totalTime = 0
        for (let i = 0; i < segmentCount; i++) {
            const baseSpeed = 40
            const conditionBonus = horse.condition * 0.6
            const speed = (baseSpeed + conditionBonus) * (0.7 + Math.random() * 0.3)
            totalTime += SEGMENT_LENGTH / speed
        }
        return { horse, totalTime }
    })

    const timings: HorseTiming[] = horseData.map((d) => ({
        horseId: d.horse.id,
        totalTime: d.totalTime,
    }))

    const sorted = [...horseData].sort((a, b) => a.totalTime - b.totalTime)
    const result: RaceResultEntry[] = sorted.map((data, index) => ({
        position: index + 1,
        horse: data.horse,
    }))

    return { timings, result }
}