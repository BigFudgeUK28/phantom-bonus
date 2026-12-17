// @vitest-environment jsdom

import { afterEach, describe, expect, test } from 'vitest'

import {
    cleanup,
    render,
    screen,
    within
} from '@testing-library/react'

import userEvent from '@testing-library/user-event'

import App from './App.jsx'

afterEach(() => {
    cleanup()
})

function setup() {
    const user = userEvent.setup()

    render(<App />)

    return user
}

function getLiveCalculation() {
    return within(
        screen.getByRole('region', {
            name: 'Live calculation'
        })
    )
}

function getConfirmedSelection() {
    return within(
        screen.getByRole('region', {
            name: 'Confirmed selection'
        })
    )
}

function getContributionValues(region, effectName) {
    const row = region.getByRole('row', {
        name: effectName
    })

    return within(row)
        .getAllByRole('cell')
        .map(cell => cell.textContent.trim())
}

describe('Application confirmation management', () => {

    test('starts without a confirmed selection', () => {
        setup()

        const confirmedSelection = screen.queryByRole('region', {
            name: 'Confirmed selection'
        })

        const confirmButton = screen.getByRole('button', {
            name: 'Confirm selection'
        })

        expect(confirmedSelection).toBeNull()
        expect(confirmButton.disabled).toBe(false)
    })

    test('confirms the default expedition configuration', async () => {
        const user = setup()

        await user.click(
            screen.getByRole('button', {
                name: 'Confirm selection'
            })
        )

        const confirmed = getConfirmedSelection()

        expect(confirmed.getByText('Expedition')).toBeTruthy()
        expect(confirmed.getByText('Fixed')).toBeTruthy()
        expect(confirmed.getByText('110')).toBeTruthy()
        expect(confirmed.getByText('112')).toBeTruthy()

        const confirmButton = screen.getByRole('button', {
            name: /Selection confirmed/i
        })

        expect(confirmButton.disabled).toBe(true)
    })

    test('preserves the confirmed result when activity changes', async () => {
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

        const live = getLiveCalculation()
        const confirmed = getConfirmedSelection()

        expect(live.getAllByText('108')).toHaveLength(2)
        expect(live.getByText('Duel · Fixed')).toBeTruthy()

        expect(confirmed.getByText('110')).toBeTruthy()
        expect(confirmed.getByText('Expedition')).toBeTruthy()

        const updateButton = screen.getByRole('button', {
            name: 'Update confirmation'
        })

        expect(updateButton.disabled).toBe(false)
    })

    test('preserves the confirmed breakdown when ratings are identical', async () => {
        const user = setup()

        await user.click(
            screen.getByRole('button', {
                name: 'Confirm selection'
            })
        )

        await user.click(
            screen.getByRole('radio', {
                name: 'Bugged'
            })
        )

        const live = getLiveCalculation()
        const confirmed = getConfirmedSelection()

        expect(live.getByText('110')).toBeTruthy()
        expect(confirmed.getByText('110')).toBeTruthy()

        expect(live.getByText('120')).toBeTruthy()
        expect(confirmed.getByText('112')).toBeTruthy()

        await user.click(
            confirmed.getByText('View confirmed breakdown')
        )

        const liveBanner = getContributionValues(
            live,
            /Captain banner/i
        )

        const confirmedBanner = getContributionValues(
            confirmed,
            /Captain banner/i
        )

        expect(liveBanner).toEqual([
            '+8',
            '+8',
            '+2',
            'Bonus cap reached'
        ])

        expect(confirmedBanner).toEqual([
            '+8',
            '+0',
            '+0',
            'Duplicate effect'
        ])

        const confirmedRations = getContributionValues(
            confirmed,
            /Expedition rations/i
        )

        expect(confirmedRations).toEqual([
            '+4',
            '+4',
            '+2',
            'Bonus cap reached'
        ])

        const updateButton = screen.getByRole('button', {
            name: 'Update confirmation'
        })

        expect(updateButton.disabled).toBe(false)
    })

    test('replaces the previous result when reconfirmed', async () => {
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

        await user.click(
            screen.getByRole('button', {
                name: 'Update confirmation'
            })
        )

        const confirmed = getConfirmedSelection()

        expect(confirmed.getByText('Duel')).toBeTruthy()
        expect(confirmed.getByText('Fixed')).toBeTruthy()

        expect(confirmed.getAllByText('108')).toHaveLength(2)

        expect(confirmed.queryByText('Expedition')).toBeNull()
        expect(confirmed.queryByText('110')).toBeNull()

        expect(
            screen.getAllByRole('region', {
                name: 'Confirmed selection'
            })
        ).toHaveLength(1)
    })

    test('recognises a return to the confirmed configuration', async () => {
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

        await user.click(
            screen.getByRole('radio', {
                name: 'Expedition'
            })
        )

        const confirmButton = screen.getByRole('button', {
            name: /Selection confirmed/i
        })

        expect(confirmButton.disabled).toBe(true)

        expect(
            screen.queryByRole('button', {
                name: 'Update confirmation'
            })
        ).toBeNull()
    })

})