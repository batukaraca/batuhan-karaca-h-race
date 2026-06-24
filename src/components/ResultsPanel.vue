<script setup lang="ts">
import { computed } from 'vue'
import type { Round } from '@/types'

const props = defineProps<{
  rounds: Round[]
}>()

// Result check
const hasAnyResult = computed(() =>
  props.rounds.some((round) => round.results.length > 0),
)
</script>

<template>
  <div class="results-panel">
    <h2 class="results-panel__title">Results</h2>
    <div class="results-panel__container">
      <p v-if="!hasAnyResult" class="results-panel__container-empty">
        No Results Yet.
      </p>

      <div v-for="round in rounds" :key="round.roundNumber">
        <div v-if="round.results.length > 0" class="results-panel__container-round">
          <h3 class="results-panel__container-round__title">
            {{ round.roundNumber }}. Lap — {{ round.distance }}m
          </h3>
          <table class="horse-list__table">
            <thead>
              <tr>
                <th>Position</th>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(entry, index) in round.results" :key="entry.horse.id">
                <td>{{ index + 1 }}</td>
                <td>{{ entry.horse.name }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.results-panel {
  font-size: 13px;
  min-width: 200px;
}

.results-panel__container {
  max-height: calc(100vh - 160px);
  overflow: auto;
}

.results-panel__container-title {
  font-size: 16px;
  margin-bottom: 8px;
}

.results-panel__container-empty {
  color: #888;
  font-style: italic;
}

.results-panel__container-round {
  margin-bottom: 12px;
}

.results-panel__container-round__title {
  font-size: 13px;
  background: #8ec07c;
  padding: 4px 6px;
  margin: 0 0 4px;
}

.horse-list__color {
  display: inline-block;
  width: 16px;
  height: 16px;
  border-radius: 3px;
}
</style>