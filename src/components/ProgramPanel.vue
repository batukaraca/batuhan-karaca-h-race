<script setup lang="ts">
import type { Round } from '@/types'

defineProps<{
  rounds: Round[]
}>()
</script>

<template>
  <div class="program-panel">
    <h2 class="program-panel__title">Program</h2>
    <div class="program-panel__container">
      <p v-if="rounds.length === 0" class="program-panel__container-empty">
        Program not created yet.
      </p>

      <div v-for="round in rounds" :key="round.roundNumber" class="program-panel__container-round">
        <h3 class="program-panel__container-round__title">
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
            <tr v-for="(horse, index) in round.horses" :key="horse.id">
              <td>{{ index + 1 }}</td>
              <td>{{ horse.name }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.program-panel {
  font-size: 13px;
  min-width: 200px;
}

.program-panel__container {
  max-height: calc(100vh - 160px);
  overflow: auto;
}

.program-panel__container-title {
  font-size: 16px;
  margin-bottom: 8px;
}

.program-panel__container-empty {
  color: #888;
  font-style: italic;
}

.program-panel__container-round {
  margin-bottom: 12px;
}

.program-panel__container-round__title {
  font-size: 13px;
  background: #e8a87c;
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