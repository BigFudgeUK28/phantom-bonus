import { CalculationMode } from '../rating/ratingModel.js'
import { buildRatingResult } from '../rating/buildRatingResult.js'

/**
 * Deliberately defective implementation.
 * Every eligible effect is accepted, including duplicates.
 */
export function calculateBuggedRating(party, activity) {
    return buildRatingResult(
        party,
        activity,
        CalculationMode.BUGGED,
        () => true
    )
}