import { describe, expect, test } from 'vitest'
import { Activity } from './ratingModel.js'
import { createDefaultParty } from './createDefaultParty.js'

describe('createDefaultParty', () => {

    test('creates a party with the expected starting configuration', () => {
        const party = createDefaultParty()

        expect(party.baseRating).toBe(100)
        expect(party.bonusCap).toBe(10)
        expect(party.effects).toHaveLength(3)
    })

    test('creates distinct banner entries sharing the same effect ID', () => {
        const party = createDefaultParty()

        const equipmentBanner = party.effects[0]
        const captainBanner = party.effects[1]

        expect(equipmentBanner.entryId).not.toBe(captainBanner.entryId)

        expect(equipmentBanner.effectId).toBe('banner')
        expect(captainBanner.effectId).toBe('banner')

        expect(equipmentBanner.bonus).toBe(8)
        expect(captainBanner.bonus).toBe(8)
    })

    test('restricts only the rations to expeditions', () => {
        const party = createDefaultParty()

        const equipmentBanner = party.effects[0]
        const captainBanner = party.effects[1]
        const rations = party.effects[2]

        expect(equipmentBanner.requiredActivity).toBeNull()
        expect(captainBanner.requiredActivity).toBeNull()

        expect(rations.requiredActivity).toBe(Activity.EXPEDITION)
        expect(rations.bonus).toBe(4)
    })

    test('creates independent party instances', () => {
        const firstParty = createDefaultParty()
        const secondParty = createDefaultParty()

        firstParty.baseRating = 999
        firstParty.effects[0].bonus = 999

        expect(secondParty.baseRating).toBe(100)
        expect(secondParty.effects[0].bonus).toBe(8)
    })

})