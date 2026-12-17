import { describe, expect, test } from 'vitest'

import {
    Activity,
    CalculationMode,
    ContributionReason
} from '../rating/ratingModel.js'

import { createDefaultParty } from '../rating/createDefaultParty.js'
import { calculateBuggedRating } from './calculateBuggedRating.js'

describe('calculateBuggedRating', () => {

    test('returns a capped expedition rating of 110', () => {
        const party = createDefaultParty()

        const result = calculateBuggedRating(
            party,
            Activity.EXPEDITION
        )

        expect(result.finalRating).toBe(110)
    })

    test('incorrectly counts both banners during an expedition', () => {
        const party = createDefaultParty()

        const result = calculateBuggedRating(
            party,
            Activity.EXPEDITION
        )

        expect(result.uncappedBonus).toBe(20)
        expect(result.uncappedRating).toBe(120)
    })

    test('allows the duplicate banner to consume the remaining allowance', () => {
        const party = createDefaultParty()

        const result = calculateBuggedRating(
            party,
            Activity.EXPEDITION
        )

        const [equipmentBanner, captainBanner, rations] = result.breakdown

        expect(equipmentBanner.appliedBonus).toBe(8)
        expect(captainBanner.appliedBonus).toBe(2)
        expect(rations.appliedBonus).toBe(0)

        expect(equipmentBanner.reason).toBe(ContributionReason.APPLIED)
        expect(captainBanner.reason).toBe(ContributionReason.CAP_REACHED)
        expect(rations.reason).toBe(ContributionReason.CAP_REACHED)
    })

    test('incorrectly produces a duel rating of 110', () => {
        const party = createDefaultParty()

        const result = calculateBuggedRating(
            party,
            Activity.DUEL
        )

        expect(result.uncappedRating).toBe(116)
        expect(result.finalRating).toBe(110)
    })

    test('excludes expedition rations during a duel', () => {
        const party = createDefaultParty()

        const result = calculateBuggedRating(
            party,
            Activity.DUEL
        )

        const rations = result.breakdown[2]

        expect(rations.availableBonus).toBe(4)
        expect(rations.uncappedBonus).toBe(0)
        expect(rations.appliedBonus).toBe(0)
        expect(rations.reason).toBe(ContributionReason.INELIGIBLE)
    })

    test('enforces the configured maximum bonus', () => {
        const party = createDefaultParty()

        party.bonusCap = 5

        const result = calculateBuggedRating(
            party,
            Activity.EXPEDITION
        )

        expect(result.totalBonus).toBe(5)
        expect(result.finalRating).toBe(105)

        expect(result.breakdown[0].appliedBonus).toBe(5)
        expect(result.breakdown[1].appliedBonus).toBe(0)
        expect(result.breakdown[2].appliedBonus).toBe(0)
    })

    test('individual contributions add up to the final rating', () => {
        const party = createDefaultParty()

        const result = calculateBuggedRating(
            party,
            Activity.EXPEDITION
        )

        const contributionTotal = result.breakdown.reduce(
            (total, contribution) => total + contribution.appliedBonus,
            0
        )

        expect(contributionTotal).toBe(result.totalBonus)

        expect(party.baseRating + contributionTotal)
            .toBe(result.finalRating)
    })

    test('does not modify the supplied party', () => {
        const party = createDefaultParty()
        const originalParty = structuredClone(party)

        calculateBuggedRating(
            party,
            Activity.EXPEDITION
        )

        expect(party).toEqual(originalParty)
    })

    test('returns the correct calculation metadata', () => {
        const party = createDefaultParty()

        const result = calculateBuggedRating(
            party,
            Activity.EXPEDITION
        )

        expect(result.activity).toBe(Activity.EXPEDITION)
        expect(result.calculationMode).toBe(CalculationMode.BUGGED)
        expect(result.baseRating).toBe(100)
        expect(result.bonusCap).toBe(10)
        expect(result.totalAvailableBonus).toBe(20)
        expect(result.breakdown).toHaveLength(3)
    })

})