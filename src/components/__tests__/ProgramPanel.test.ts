import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProgramPanel from '@/components/ProgramPanel.vue'
import type { Round } from '@/types'

const sampleRounds: Round[] = [
    {
        roundNumber: 1,
        distance: 1200,
        horses: [
            { id: 1, name: 'Ada Lovelace', color: '#E6194B', condition: 80 },
            { id: 2, name: 'Grace Hopper', color: '#3CB44B', condition: 45 },
        ],
        results: [],
    },
    {
        roundNumber: 2,
        distance: 1400,
        horses: [
            { id: 3, name: 'Alan Turing', color: '#4363D8', condition: 60 },
            { id: 4, name: 'Marie Curie', color: '#911EB4', condition: 90 },
        ],
        results: [],
    },
]

describe('ProgramPanel', () => {
    it('renders a section for each round', () => {
        const wrapper = mount(ProgramPanel, {
            props: { rounds: sampleRounds },
        })
        const roundTitles = wrapper.findAll('h3')
        expect(roundTitles).toHaveLength(sampleRounds.length)
    })

    it('displays the round number and distance', () => {
        const wrapper = mount(ProgramPanel, {
            props: { rounds: sampleRounds },
        })
        const text = wrapper.text()
        expect(text).toContain('1200m')
        expect(text).toContain('1400m')
    })

    it('lists the horses scheduled for each round', () => {
        const wrapper = mount(ProgramPanel, {
            props: { rounds: sampleRounds },
        })
        const text = wrapper.text()
        expect(text).toContain('Ada Lovelace')
        expect(text).toContain('Marie Curie')
    })

    it('shows an empty message when there are no rounds', () => {
        const wrapper = mount(ProgramPanel, {
            props: { rounds: [] },
        })
        const text = wrapper.text()
        expect(text).toContain('Program not created yet')
    })
})