import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ResultsPanel from '@/components/ResultsPanel.vue'
import type { Round } from '@/types'

const ada = { id: 1, name: 'Ada Lovelace', color: '#E6194B', condition: 80 }
const grace = { id: 2, name: 'Grace Hopper', color: '#3CB44B', condition: 45 }

const roundsWithOneFinished: Round[] = [
    {
        roundNumber: 1,
        distance: 1200,
        horses: [ada, grace],
        results: [
            { position: 1, horse: ada },
            { position: 2, horse: grace },
        ],
    },
    {
        roundNumber: 2,
        distance: 1400,
        horses: [ada, grace],
        results: [],
    },
]

describe('ResultsPanel', () => {
    it('shows an empty message when no round has results yet', () => {
        const emptyRounds: Round[] = [
            { roundNumber: 1, distance: 1200, horses: [ada, grace], results: [] },
        ]
        const wrapper = mount(ResultsPanel, {
            props: { rounds: emptyRounds },
        })
        expect(wrapper.text()).toContain('No Results Yet')
    })

    it('only displays rounds that have results', () => {
        const wrapper = mount(ResultsPanel, {
            props: { rounds: roundsWithOneFinished },
        })
        const text = wrapper.text()
        // Biten tur görünür.
        expect(text).toContain('1200m')
        expect(text).not.toContain('1400m')
    })

    it('lists finishers in their finishing order', () => {
        const wrapper = mount(ResultsPanel, {
            props: { rounds: roundsWithOneFinished },
        })
        // Sonuç tablosundaki gövde satırları.
        const rows = wrapper.findAll('tbody tr')
        expect(rows).toHaveLength(2)
        // İlk sırada kazanan (Ada), ikinci Grace olmalı.
        expect(rows[0]!.text()).toContain('Ada Lovelace')
        expect(rows[1]!.text()).toContain('Grace Hopper')
    })
})