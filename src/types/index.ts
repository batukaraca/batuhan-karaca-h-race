export interface Horse {
  id: number
  name: string
  color: string
  condition: number 
}

export interface RaceResultEntry {
  position: number
  horse: Horse
}

export interface Round {
  roundNumber: number
  distance: number
  horses: Horse[]
  results: RaceResultEntry[]
}