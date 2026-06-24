<script setup lang="ts">
import type { Horse } from '@/types'

defineProps<{
  horses: Horse[]
}>()
</script>

<template>
  <div class="horse-list">
    <h2 class="horse-list__title">Horse List (1-{{ horses.length }})</h2>

    <table class="horse-list__table">
      <thead>
        <tr>
          <th></th>
          <th>Name</th>
          <th>Condition</th>
          <th>Color</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(horse, index) in horses" :key="horse.id">
          <td>{{ index + 1 }}</td>
          <td>{{ horse.name }}</td>
          <td>{{ horse.condition }}</td>
          <td>
            <span class="horse-list__color" :style="{ backgroundColor: horse.color }"></span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.horse-list {
  font-family: sans-serif;
  font-size: 14px;
}

.horse-list__title {
  font-size: 16px;
  margin-bottom: 8px;
}

.horse-list__color {
  display: inline-block;
  width: 16px;
  height: 16px;
  border-radius: 3px;
}
</style>