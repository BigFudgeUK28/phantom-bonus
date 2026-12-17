import { CalculationMode } from './ratingModel.js'
import { buildRatingResult } from './buildRatingResult.js'

export function calculateRating(party, activity) {
    const countedEffectIds = new Set()

    function tryRegisterEffect(effectId) {
        if (countedEffectIds.has(effectId)) {
            return false
        }

        countedEffectIds.add(effectId)

        return true
    }

    return buildRatingResult(
        party,
        activity,
        CalculationMode.FIXED,
        tryRegisterEffect
    )
}