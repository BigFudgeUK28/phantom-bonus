import { ContributionReason } from './ratingModel.js'

export function buildRatingResult(
    party,
    activity,
    calculationMode,
    tryRegisterEffect
) {
    let totalAvailableBonus = 0
    let uncappedBonus = 0
    let totalBonus = 0

    const breakdown = []

    for (const effect of party.effects) {
        totalAvailableBonus += effect.bonus

        const isEligible =
            effect.requiredActivity === null ||
            effect.requiredActivity === activity

        let countedBonus = 0
        let appliedBonus = 0
        let reason

        if (!isEligible) {
            reason = ContributionReason.INELIGIBLE
        } else if (!tryRegisterEffect(effect.effectId)) {
            reason = ContributionReason.DUPLICATE
        } else {
            countedBonus = effect.bonus

            const remainingAllowance = party.bonusCap - totalBonus

            appliedBonus = Math.min(
                countedBonus,
                remainingAllowance
            )

            reason = appliedBonus < countedBonus
                ? ContributionReason.CAP_REACHED
                : ContributionReason.APPLIED
        }

        uncappedBonus += countedBonus
        totalBonus += appliedBonus

        breakdown.push({
            entryId: effect.entryId,
            effectId: effect.effectId,
            displayName: effect.displayName,
            availableBonus: effect.bonus,
            uncappedBonus: countedBonus,
            appliedBonus,
            reason
        })
    }

    return {
        activity,
        calculationMode,
        baseRating: party.baseRating,
        bonusCap: party.bonusCap,
        totalAvailableBonus,
        uncappedBonus,
        uncappedRating: party.baseRating + uncappedBonus,
        totalBonus,
        finalRating: party.baseRating + totalBonus,
        breakdown
    }
}