import { Activity } from './ratingModel.js'

const bannerEffect = {
    effectId: 'banner',
    bonus: 8,
    requiredActivity: null
}

export function createDefaultParty() {
    return {
        baseRating: 100,
        bonusCap: 10,

        effects: [
            {
                entryId: 'equipment-banner',
                displayName: 'Equipment banner',
                ...bannerEffect
            },
            {
                entryId: 'captain-banner',
                displayName: 'Captain banner',
                ...bannerEffect
            },
            {
                entryId: 'expedition-rations',
                effectId: 'rations',
                displayName: 'Expedition rations',
                bonus: 4,
                requiredActivity: Activity.EXPEDITION
            }
        ]
    }
}