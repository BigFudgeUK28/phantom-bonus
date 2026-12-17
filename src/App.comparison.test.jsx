// @vitest-environment jsdom

import { afterEach, describe, expect, test } from 'vitest'

import {
    cleanup,
    render,
    screen,
    within
} from '@testing-library/react'

import userEvent from '@testing-library/user-event'

import {
    getAllocationPercentage
} from './presentation/allocationDisplay.js'

import App from './App.jsx'

afterEach(() => {
    cleanup()
})

function setup() {
    const user = userEvent.setup()

    render(<App />)

    return user
}

function getCalculationCard(mode) {
    return within(
        screen.getByRole('article', {
            name: `${mode} calculation`
        })
    )
}

function getAllocationValue(card, effectName) {
    const entry = card.getByText(effectName).closest('li')

    return entry.querySelector('strong').textContent
}

describe('Bonus allocation comparison', () => {

    test('shows identical expedition ratings with different contributions', () => {
        setup()

        const bugged = getCalculationCard('Bugged')
        const fixed = getCalculationCard('Fixed')

        expect(bugged.getByText('110 pts')).toBeTruthy()
        expect(fixed.getByText('110 pts')).toBeTruthy()

        expect(bugged.getByText('120 before cap')).toBeTruthy()
        expect(fixed.getByText('112 before cap')).toBeTruthy()

        expect(getAllocationValue(bugged, 'Captain banner'))
            .toBe('+2')

        expect(getAllocationValue(fixed, 'Captain banner'))
            .toBe('+0')

        expect(getAllocationValue(bugged, 'Expedition rations'))
            .toBe('+0')

        expect(getAllocationValue(fixed, 'Expedition rations'))
            .toBe('+2')
    })

    test('exposes the duplicate bonus when switching to Duel', async () => {
        const user = setup()

        await user.click(
            screen.getByRole('radio', {
                name: 'Duel'
            })
        )

        const bugged = getCalculationCard('Bugged')
        const fixed = getCalculationCard('Fixed')

        expect(bugged.getByText('110 pts')).toBeTruthy()
        expect(fixed.getByText('108 pts')).toBeTruthy()

        expect(getAllocationValue(bugged, 'Unused allowance'))
            .toBe('0')

        expect(getAllocationValue(fixed, 'Unused allowance'))
            .toBe('2')
    })

    test('moves the preview indicator between calculation modes', async () => {
        const user = setup()

        const bugged = getCalculationCard('Bugged')
        const fixed = getCalculationCard('Fixed')

        expect(fixed.getByText('In preview')).toBeTruthy()
        expect(bugged.queryByText('In preview')).toBeNull()

        await user.click(
            screen.getByRole('radio', {
                name: 'Bugged'
            })
        )

        expect(bugged.getByText('In preview')).toBeTruthy()
        expect(fixed.queryByText('In preview')).toBeNull()
    })

    test('updates comparisons without replacing the confirmed result', async () => {
        const user = setup()

        await user.click(
            screen.getByRole('button', {
                name: 'Confirm selection'
            })
        )

        await user.click(
            screen.getByRole('radio', {
                name: 'Duel'
            })
        )

        const fixed = getCalculationCard('Fixed')

        const confirmed = within(
            screen.getByRole('region', {
                name: 'Confirmed selection'
            })
        )

        expect(fixed.getByText('108 pts')).toBeTruthy()

        expect(confirmed.getByText('Expedition')).toBeTruthy()
        expect(confirmed.getByText('110')).toBeTruthy()
    })

    test.each([
        { applied: 10, cap: 10, expected: 100 },
        { applied: 8, cap: 10, expected: 80 },
        { applied: 4, cap: 10, expected: 40 },
        { applied: 2, cap: 10, expected: 20 },
        { applied: 0, cap: 10, expected: 0 },
        { applied: 0, cap: 0, expected: 0 }
    ])(
        'calculates $expected% for $applied applied against a cap of $cap',
        ({ applied, cap, expected }) => {
            expect(getAllocationPercentage(applied, cap))
                .toBe(expected)
        }
    )

})