import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Horse, Round } from '@/types'
import { generateHorses } from '@/utils/horseGenerator'
import { generateSchedule } from '@/utils/scheduleGenerator'
import { simulateRace } from '@/utils/raceEngine'
import type { RaceSimulation } from '@/utils/raceEngine'
import { SEGMENT_LENGTH } from '@/constants/raceConfig'

type RaceStatus = 'idle' | 'running' | 'paused' | 'finished'

export const useRaceStore = defineStore('race', () => {
  const horses = ref<Horse[]>([])
  const rounds = ref<Round[]>([])
  const horsePositions = ref<Record<number, number>>({})
  const currentRoundIndex = ref(-1)
  const status = ref<RaceStatus>('idle')

  let intervalId: ReturnType<typeof setInterval> | null = null
  let activeSim: RaceSimulation | null = null
  let activeSegmentCount = 0
  let activeMaxTime = 0
  let elapsedSegments = 0
  let roundResolver: (() => void) | null = null
  let raceToken = 0

  function initializeHorses() {
    horses.value = generateHorses()
  }

  function generateProgram() {
    stopInterval()
    raceToken++
    rounds.value = generateSchedule(horses.value)
    horsePositions.value = {}
    currentRoundIndex.value = -1
    status.value = 'idle'
  }

  function stopInterval() {
    if (intervalId !== null) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  function startTicking() {
    tick()
    intervalId = setInterval(tick, 1000)
  }

  /** Yarış bitince hemen başlamasın diye */
  function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  function tick() {
    if (!activeSim) return

    elapsedSegments++
    const timeRatio = elapsedSegments / activeSegmentCount

    const newPositions: Record<number, number> = { ...horsePositions.value }
    activeSim.timings.forEach((t) => {
      const horseProgress = Math.min((timeRatio * activeMaxTime) / t.totalTime, 1)
      newPositions[t.horseId] = Math.round(horseProgress * 100)
    })
    horsePositions.value = newPositions

    if (elapsedSegments >= activeSegmentCount) {
      stopInterval()
      const round = rounds.value[currentRoundIndex.value]
      if (round) round.results = activeSim.result
      const done = roundResolver
      roundResolver = null
      if (done) done() // turu tamamla
    }
  }

  function runRound(round: Round): Promise<void> {
    return new Promise((resolve) => {
      activeSim = simulateRace(round.horses, round.distance)
      activeSegmentCount = round.distance / SEGMENT_LENGTH
      activeMaxTime = Math.max(...activeSim.timings.map((t) => t.totalTime))
      elapsedSegments = 0
      roundResolver = resolve

      // Atları başa al
      const resetPositions: Record<number, number> = {}
      round.horses.forEach((h) => {
        resetPositions[h.id] = 0
      })
      horsePositions.value = resetPositions

      // Atların başlangıçta az biraz gözüksün
      setTimeout(() => {
        startTicking()
      }, 800)
    })
  }

  async function startRace() {
    if (status.value === 'paused') {
      status.value = 'running'
      startTicking()
      return
    }

    if (status.value === 'running') return
    if (rounds.value.length === 0) return

    status.value = 'running'
    const myToken = raceToken
    const startFrom = currentRoundIndex.value < 0 ? 0 : currentRoundIndex.value

    for (let i = startFrom; i < rounds.value.length; i++) {
      // Yeni programa basılırsa baştan
      if (myToken !== raceToken) return
      currentRoundIndex.value = i
      await runRound(rounds.value[i]!)
      if (status.value !== 'running') break

      // Son tur bitince sıfırla
      if (i < rounds.value.length - 1) {
        await delay(1500)
        if (myToken !== raceToken || status.value !== 'running') break
      }
    }

    if (myToken === raceToken && status.value === 'running') {
      status.value = 'finished'
    }
  }

  function pauseRace() {
    if (status.value !== 'running') return
    stopInterval()
    status.value = 'paused'
  }

  /** Başlat/Duraklat butonu */
  function toggleRace() {
    if (status.value === 'running') {
      pauseRace()
    } else {
      startRace()
    }
  }

  return {
    horses,
    rounds,
    horsePositions,
    currentRoundIndex,
    status,
    initializeHorses,
    generateProgram,
    startRace,
    pauseRace,
    toggleRace,
  }
})