import { describe, expect, test } from 'vitest'

import {
    Activity,
    CalculationMode,
    ContributionReason
} from './ratingModel.js'

import { createDefaultParty } from './createDefaultParty.js'
import { calculateRating } from './calculateRating.js'

describe('calculateRating', () => {

    test('produces an expedition rating of 110', () => {
        const party = createDefaultParty()

        const result = calculateRating(
            party,
            Activity.EXPEDITION
        )

        expect(result.finalRating).toBe(110)
    })

    test('prevents a duplicate banner from consuming the expedition bonus allowance', () => {
        const party = createDefaultParty()

        const result = calculateRating(
            party,
            Activity.EXPEDITION
        )

        const [equipmentBanner, captainBanner, rations] = result.breakdown

        expect(result.finalRating).toBe(110)

        expect(equipmentBanner.appliedBonus).toBe(8)

        expect(captainBanner.appliedBonus).toBe(0)
        expect(captainBanner.uncappedBonus).toBe(0)
        expect(captainBanner.reason).toBe(ContributionReason.DUPLICATE)

        expect(rations.appliedBonus).toBe(2)
        expect(rations.reason).toBe(ContributionReason.CAP_REACHED)

        expect(result.uncappedRating).toBe(112)
    })

    test('produces a corrected duel rating of 108', () => {
        const party = createDefaultParty()

        const result = calculateRating(
            party,
            Activity.DUEL
        )

        expect(result.finalRating).toBe(108)
        expect(result.uncappedRating).toBe(108)
        expect(result.totalBonus).toBe(8)
    })

    test('counts an effect only once regardless of duplicate entries', () => {
        const party = createDefaultParty()

        party.bonusCap = 100

        party.effects.push({
            ...party.effects[0],
            entryId: 'guild-banner',
            displayName: 'Guild banner'
        })

        const result = calculateRating(
            party,
            Activity.DUEL
        )

        expect(result.finalRating).toBe(108)
        expect(result.uncappedRating).toBe(108)

        expect(result.breakdown[0].appliedBonus).toBe(8)

        expect(result.breakdown[1].appliedBonus).toBe(0)
        expect(result.breakdown[1].reason)
            .toBe(ContributionReason.DUPLICATE)

        expect(result.breakdown[3].appliedBonus).toBe(0)
        expect(result.breakdown[3].reason)
            .toBe(ContributionReason.DUPLICATE)
    })

    test('counts distinct effect IDs with identical display names', () => {
        const party = createDefaultParty()

        party.bonusCap = 100

        party.effects[0].displayName = 'Blessing'
        party.effects[0].effectId = 'guild-blessing'

        party.effects[1].displayName = 'Blessing'
        party.effects[1].effectId = 'temple-blessing'

        const result = calculateRating(
            party,
            Activity.DUEL
        )

        expect(result.finalRating).toBe(116)

        expect(result.breakdown[0].appliedBonus).toBe(8)
        expect(result.breakdown[1].appliedBonus).toBe(8)

        expect(result.breakdown[0].reason)
            .toBe(ContributionReason.APPLIED)

        expect(result.breakdown[1].reason)
            .toBe(ContributionReason.APPLIED)
    })

    test('an ineligible effect does not block an eligible duplicate', () => {
        const party = createDefaultParty()

        party.effects[0].requiredActivity = Activity.EXPEDITION

        const result = calculateRating(
            party,
            Activity.DUEL
        )

        const [equipmentBanner, captainBanner] = result.breakdown

        expect(equipmentBanner.appliedBonus).toBe(0)
        expect(equipmentBanner.reason)
            .toBe(ContributionReason.INELIGIBLE)

        expect(captainBanner.appliedBonus).toBe(8)
        expect(captainBanner.reason)
            .toBe(ContributionReason.APPLIED)

        expect(result.finalRating).toBe(108)
    })

    test('applies no bonuses when the bonus cap is zero', () => {
        const party = createDefaultParty()

        party.bonusCap = 0

        const result = calculateRating(
            party,
            Activity.EXPEDITION
        )

        expect(result.finalRating).toBe(100)
        expect(result.totalBonus).toBe(0)
        expect(result.uncappedRating).toBe(112)

        expect(result.breakdown[0].appliedBonus).toBe(0)
        expect(result.breakdown[1].appliedBonus).toBe(0)
        expect(result.breakdown[2].appliedBonus).toBe(0)

        expect(result.breakdown[0].reason)
            .toBe(ContributionReason.CAP_REACHED)

        expect(result.breakdown[1].reason)
            .toBe(ContributionReason.DUPLICATE)
    })

    test('reduces a bonus to the remaining available allowance', () => {
        const party = createDefaultParty()

        party.bonusCap = 9

        const result = calculateRating(
            party,
            Activity.EXPEDITION
        )

        const rations = result.breakdown[2]

        expect(rations.availableBonus).toBe(4)
        expect(rations.uncappedBonus).toBe(4)
        expect(rations.appliedBonus).toBe(1)

        expect(rations.reason)
            .toBe(ContributionReason.CAP_REACHED)

        expect(result.finalRating).toBe(109)
    })

    test('applies bonuses in their supplied order', () => {
        const party = createDefaultParty()

        const [equipmentBanner, captainBanner, rations] = party.effects

        party.effects = [
            rations,
            equipmentBanner,
            captainBanner
        ]

        const result = calculateRating(
            party,
            Activity.EXPEDITION
        )

        expect(result.breakdown[0].entryId)
            .toBe('expedition-rations')

        expect(result.breakdown[0].appliedBonus).toBe(4)

        expect(result.breakdown[1].entryId)
            .toBe('equipment-banner')

        expect(result.breakdown[1].appliedBonus).toBe(6)

        expect(result.breakdown[2].appliedBonus).toBe(0)

        expect(result.breakdown[2].reason)
            .toBe(ContributionReason.DUPLICATE)

        expect(result.finalRating).toBe(110)
    })

    test('returns the base rating when the party has no effects', () => {
        const party = createDefaultParty()

        party.effects = []

        const result = calculateRating(
            party,
            Activity.EXPEDITION
        )

        expect(result.finalRating).toBe(100)
        expect(result.uncappedRating).toBe(100)
        expect(result.totalAvailableBonus).toBe(0)
        expect(result.uncappedBonus).toBe(0)
        expect(result.totalBonus).toBe(0)
        expect(result.breakdown).toHaveLength(0)
    })

    test('does not modify the supplied party', () => {
        const party = createDefaultParty()
        const originalParty = structuredClone(party)

        calculateRating(
            party,
            Activity.EXPEDITION
        )

        expect(party).toEqual(originalParty)
    })

    test('does not share counted effect IDs between calculations', () => {
        const party = createDefaultParty()

        const firstResult = calculateRating(
            party,
            Activity.EXPEDITION
        )

        const duelResult = calculateRating(
            party,
            Activity.DUEL
        )

        const secondResult = calculateRating(
            party,
            Activity.EXPEDITION
        )

        expect(firstResult.finalRating).toBe(110)
        expect(duelResult.finalRating).toBe(108)
        expect(secondResult.finalRating).toBe(110)

        expect(secondResult).toEqual(firstResult)
        expect(secondResult).not.toBe(firstResult)
    })

    test('returns the correct calculation metadata', () => {
        const party = createDefaultParty()

        const result = calculateRating(
            party,
            Activity.EXPEDITION
        )

        expect(result.activity).toBe(Activity.EXPEDITION)
        expect(result.calculationMode).toBe(CalculationMode.FIXED)

        expect(result.baseRating).toBe(100)
        expect(result.bonusCap).toBe(10)

        expect(result.totalAvailableBonus).toBe(20)
        expect(result.uncappedBonus).toBe(12)
        expect(result.totalBonus).toBe(10)

        expect(result.breakdown).toHaveLength(3)
    })

    test.each([
        {
            activity: Activity.EXPEDITION,
            bonusCap: 10,
            expectedRating: 110
        },
        {
            activity: Activity.DUEL,
            bonusCap: 10,
            expectedRating: 108
        },
        {
            activity: Activity.EXPEDITION,
            bonusCap: 100,
            expectedRating: 112
        },
        {
            activity: Activity.DUEL,
            bonusCap: 100,
            expectedRating: 108
        },
        {
            activity: Activity.EXPEDITION,
            bonusCap: 5,
            expectedRating: 105
        },
        {
            activity: Activity.DUEL,
            bonusCap: 0,
            expectedRating: 100
        }
    ])(
        'calculates $expectedRating for $activity with a bonus cap of $bonusCap',
        ({ activity, bonusCap, expectedRating }) => {
            const party = createDefaultParty()

            party.bonusCap = bonusCap

            const result = calculateRating(party, activity)

            const contributionTotal = result.breakdown.reduce(
                (total, contribution) => total + contribution.appliedBonus,
                0
            )

            expect(result.finalRating).toBe(expectedRating)

            expect(result.totalBonus)
                .toBeLessThanOrEqual(bonusCap)

            expect(contributionTotal)
                .toBe(result.totalBonus)

            expect(party.baseRating + contributionTotal)
                .toBe(result.finalRating)
        }
    )

})