import {
    Activity,
    CalculationMode,
    ContributionReason
} from '../rating/ratingModel.js'

export const activityLabels = Object.freeze({
    [Activity.EXPEDITION]: 'Expedition',
    [Activity.DUEL]: 'Duel'
})

export const calculationModeLabels = Object.freeze({
    [CalculationMode.BUGGED]: 'Bugged',
    [CalculationMode.FIXED]: 'Fixed'
})

export const contributionReasonLabels = Object.freeze({
    [ContributionReason.APPLIED]: 'Applied',
    [ContributionReason.INELIGIBLE]: 'Ineligible',
    [ContributionReason.CAP_REACHED]: 'Bonus cap reached',
    [ContributionReason.DUPLICATE]: 'Duplicate effect'
})

export function formatBonus(value) {
    return value >= 0 ? `+${value}` : String(value)
}