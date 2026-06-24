<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useRaceStore } from '@/stores/race'
import HeaderBar from '@/components/HeaderBar.vue'
import HorseList from '@/components/HorseList.vue'
import RaceTrack from '@/components/RaceTrack.vue'
import ProgramPanel from '@/components/ProgramPanel.vue'
import ResultsPanel from '@/components/ResultsPanel.vue'

const raceStore = useRaceStore()

const trackHorses = computed(() => {
  const index = raceStore.currentRoundIndex
  const activeIndex = index >= 0 ? index : 0
  return raceStore.rounds[activeIndex]?.horses ?? []
})

const activeRound = computed(() => {
  const index = raceStore.currentRoundIndex
  const activeIndex = index >= 0 ? index : 0
  return raceStore.rounds[activeIndex] ?? null
})

onMounted(() => {
  raceStore.initializeHorses()
})
</script>

<template>
  <div class="app">
    <HeaderBar />

    <div class="app__layout">
      <HorseList :horses="raceStore.horses" />
      <RaceTrack :horses="trackHorses" :positions="raceStore.horsePositions" :round="activeRound" />
      <ProgramPanel :rounds="raceStore.rounds" />
      <ResultsPanel :rounds="raceStore.rounds" />
    </div>
  </div>
</template>

<style scoped>
.app {
  font-family: sans-serif;
}

.app__layout {
  display: flex;
  gap: 16px;
  padding: 16px;
  flex-direction: column;
}

@media screen and (min-width: 1200px) {
  .app {
    height: 100vh;
    overflow: hidden;
  }

  .app__layout {
    flex-direction: row;
  }
}
</style>