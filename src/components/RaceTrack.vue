<script setup lang="ts">
import type { Horse, Round } from '@/types'
import HorseIcon from '@/components/HorseIcon.vue'

defineProps<{
  horses: Horse[]
  positions: Record<number, number>
  round: Round | null
}>()
</script>

<template>
  <div class="race-track">
    <div v-for="(horse, index) in horses" :key="horse.id" class="race-track__lane">
      <span class="race-track__lane-number">[{{ index + 1 }}] [{{ horse.id }}]</span>

      <div class="race-track__track">
        <span class="race-track__horse" :style="{
          left: (positions[horse.id] ?? 0) + '%',
          transition: (positions[horse.id] ?? 0) === 0 ? 'none' : 'left 1s linear',
        }">
          <HorseIcon :color="horse.color"
            :racing="(positions[horse.id] ?? 0) > 0 && (positions[horse.id] ?? 0) < 100" />
        </span>
      </div>
    </div>

    <div v-if="round" class="race-track__finish"></div>

    <div v-if="round" class="race-track__finish-label">FINISH</div>

    <div v-if="round" class="race-track__label">
      {{ round.roundNumber }}. Lap — {{ round.distance }}m
    </div>
  </div>
</template>

<style scoped>
.race-track {
  flex: 1;
  position: relative;
  margin-top: 32px;
  padding-bottom: 32px;
  height: 100%;
}

.race-track__lane {
  display: flex;
  align-items: center;
  height: 60px;
  gap: 24px;
  border-bottom: 1px dashed #bbb;
}

.race-track__lane-number {
  width: 24px;
  text-align: center;
  font-size: 12px;
  color: #666;
  text-wrap: nowrap;
}

.race-track__track {
  position: relative;
  flex: 1;
  height: 100%;
  margin-inline-end: 42px;
}

.race-track__horse {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
}

.race-track__finish {
  position: absolute;
  top: 8px;
  right: 50px;
  bottom: 0;
  width: 2px;
  background: #c0392b;
}

.race-track__finish-label {
  position: absolute;
  bottom: 6px;
  right: 60px;
  text-align: center;
  color: #c0392b;
  font-size: 13px;
  font-weight: bold;
}

.race-track__label {
  position: absolute;
  bottom: 6px;
  left: 0;
  right: 0;
  text-align: center;
  color: #c0392b;
  font-size: 13px;
  font-weight: bold;
}
</style>