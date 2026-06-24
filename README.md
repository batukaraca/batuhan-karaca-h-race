# Horse Racing Game

An interactive horse racing game built with Vue 3, TypeScript, and Pinia.

## Features

- 20 uniquely colored horses with random condition scores (30–100)
- Generates a 6-round program (10 randomly selected horses per round)
- Rounds run sequentially at increasing distances (1200m → 2200m)
- Segment-based race simulation: condition-weighted with per-100m randomness
- Animated horse movement with start/pause control
- Sequential results display

## Tech Stack

- Vue 3 (Composition API, `<script setup>`)
- TypeScript
- Pinia (state management)
- Vite (build tool)
- Vitest (unit & component tests)
- Playwright (end-to-end tests)

## Project Setup

\`\`\`sh
npm install
\`\`\`

### Run in development

\`\`\`sh
npm run dev
\`\`\`

### Run unit & component tests

\`\`\`sh
npm run test:unit
\`\`\`

### Run end-to-end tests

\`\`\`sh
npm run test:e2e
\`\`\`

### Build for production

\`\`\`sh
npm run build
\`\`\`

## Architecture

- `src/types` — shared TypeScript interfaces
- `src/constants` — race configuration (distances, colors, counts)
- `src/utils` — pure logic (horse generation, scheduling, race simulation)
- `src/stores` — Pinia store managing game state and race flow
- `src/components` — presentational and container components

Pure logic is kept separate from UI and state for testability and clarity.