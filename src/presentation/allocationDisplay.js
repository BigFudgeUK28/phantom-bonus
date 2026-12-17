export function getAllocationPercentage(appliedBonus, bonusCap) {
    if (bonusCap <= 0) {
        return 0
    }

    return (appliedBonus / bonusCap) * 100
}

export function getUnusedAllowance(result) {
    return result.bonusCap - result.totalBonus
}

export function getRatingDifference(buggedResult, fixedResult) {
    return {
        uncappedDifference:
            buggedResult.uncappedRating - fixedResult.uncappedRating,

        finalDifference:
            buggedResult.finalRating - fixedResult.finalRating
    }
}