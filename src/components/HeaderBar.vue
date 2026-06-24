<script setup lang="ts">
import { computed } from 'vue'
import { useRaceStore } from '@/stores/race'

const raceStore = useRaceStore()

const startButtonLabel = computed(() =>
  raceStore.status === 'running' ? 'Pause' : 'Start',
)

const isStartDisabled = computed(
  () => raceStore.rounds.length === 0 || raceStore.status === 'finished',
)
</script>

<template>
  <header class="header-bar">
    <h1 class="header-bar__title">Horse Racing</h1>

    <div class="header-bar__actions">
      <button class="header-bar__button" @click="raceStore.generateProgram()">
        Generate Program
      </button>
      <button class="header-bar__button" :disabled="isStartDisabled" @click="raceStore.toggleRace()">
        {{ startButtonLabel }}
      </button>
    </div>
  </header>
</template>

<style scoped>
.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #f5f5f5;
  border-bottom: 1px solid #ddd;
}

.header-bar__title {
  font-size: 18px;
  margin: 0;
}

.header-bar__actions {
  display: flex;
  gap: 8px;
}

.header-bar__button {
  padding: 8px 14px;
  border: 1px solid #999;
  background: white;
  cursor: pointer;
  font-size: 14px;
}

.header-bar__button:hover {
  background: #eee;
}

.header-bar__button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>