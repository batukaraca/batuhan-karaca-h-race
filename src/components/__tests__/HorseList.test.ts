import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HorseList from '@/components/HorseList.vue'
import type { Horse } from '@/types'

const sampleHorses: Horse[] = [
    { id: 1, name: 'Ada Lovelace', color: '#E6194B', condition: 80 },
    { id: 2, name: 'Grace Hopper', color: '#3CB44B', condition: 45 },
    { id: 3, name: 'Alan Turing', color: '#4363D8', condition: 60 },
]

describe('HorseList', () => {
    it('renders a row for each horse', () => {
        const wrapper = mount(HorseList, {
            props: { horses: sampleHorses },
        })
        const rows = wrapper.findAll('tbody tr')
        expect(rows).toHaveLength(sampleHorses.length)
    })

    it('displays each horse name and condition', () => {
        const wrapper = mount(HorseList, {
            props: { horses: sampleHorses },
        })
        const text = wrapper.text()
        expect(text).toContain('Ada Lovelace')
        expect(text).toContain('80')
        expect(text).toContain('Grace Hopper')
    })

    it('renders no rows when the horse list is empty', () => {
        const wrapper = mount(HorseList, {
            props: { horses: [] },
        })
        const rows = wrapper.findAll('tbody tr')
        expect(rows).toHaveLength(0)
    })
})