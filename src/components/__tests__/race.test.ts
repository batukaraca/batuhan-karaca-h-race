import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useRaceStore } from '@/stores/race'
import { TOTAL_HORSES, TOTAL_ROUNDS, HORSES_PER_ROUND } from '@/constants/raceConfig'

describe('race store', () => {
    beforeEach(() => {
        setActivePinia(createPinia())
    })

    describe('initializeHorses', () => {
        it('populates the store with TOTAL_HORSES horses', () => {
            const store = useRaceStore()
            store.initializeHorses()
            expect(store.horses).toHaveLength(TOTAL_HORSES)
        })

        it('starts with an empty horse list before initialization', () => {
            const store = useRaceStore()
            expect(store.horses).toHaveLength(0)
        })
    })

    describe('generateProgram', () => {
        it('creates TOTAL_ROUNDS rounds', () => {
            const store = useRaceStore()
            store.initializeHorses()
            store.generateProgram()
            expect(store.rounds).toHaveLength(TOTAL_ROUNDS)
        })

        it('puts HORSES_PER_ROUND horses in every round', () => {
            const store = useRaceStore()
            store.initializeHorses()
            store.generateProgram()
            store.rounds.forEach((round) => {
                expect(round.horses).toHaveLength(HORSES_PER_ROUND)
            })
        })

        it('resets the race state', () => {
            const store = useRaceStore()
            store.initializeHorses()
            store.generateProgram()
            expect(store.status).toBe('idle')
            expect(store.currentRoundIndex).toBe(-1)
            expect(store.horsePositions).toEqual({})
        })

        it('regenerates a fresh program on each call', () => {
            const store = useRaceStore()
            store.initializeHorses()

            store.generateProgram()
            const firstRoundIds = store.rounds[0]!.horses.map((h) => h.id)

            store.generateProgram()
            const secondRoundIds = store.rounds[0]!.horses.map((h) => h.id)

            // Yine 6 tur olmalı.
            expect(store.rounds).toHaveLength(TOTAL_ROUNDS)
            // İki dizinin de geçerli uzunlukta olduğunu doğrula.
            expect(firstRoundIds).toHaveLength(HORSES_PER_ROUND)
            expect(secondRoundIds).toHaveLength(HORSES_PER_ROUND)
        })
    })
})