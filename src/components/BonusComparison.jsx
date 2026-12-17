import BonusAllocation from './BonusAllocation.jsx'

import {
    Activity,
    CalculationMode
} from '../rating/ratingModel.js'

import {
    activityLabels,
    formatBonus
} from '../presentation/ratingDisplay.js'

import {
    getRatingDifference
} from '../presentation/allocationDisplay.js'

import './BonusComparison.css'

function BonusComparison({
    buggedResult,
    fixedResult,
    calculationMode
}) {
    const { uncappedDifference, finalDifference } =
        getRatingDifference(buggedResult, fixedResult)

    const isHidden = finalDifference === 0

    const heading = isHidden
        ? 'Same rating, different contributions.'
        : 'The duplicate grants an unfair advantage.'

    const explanation =
        fixedResult.activity === Activity.EXPEDITION
            ? 'The duplicate banner consumes the remaining allowance that should have gone to expedition rations.'
            : 'Rations are ineligible during duels, exposing the additional rating granted by the duplicate banner.'

    return (
        <section
            className="comparison-panel"
            aria-label="Bonus allocation comparison"
        >
            <div className="comparison-heading">
                <p className="eyebrow">
                    Calculation comparison
                </p>

                <span className="comparison-activity">
                    {activityLabels[fixedResult.activity]}
                </span>
            </div>

            <h2>{heading}</h2>

            <p className="comparison-description">
                The duplicate adds{' '}

                <strong>
                    {formatBonus(uncappedDifference)}
                </strong>

                {' '}before the cap and{' '}

                <strong className={isHidden ? '' : 'difference-exposed'}>
                    {formatBonus(finalDifference)}
                </strong>

                {' '}to the final rating.
            </p>

            <div className="comparison-grid">
                <BonusAllocation
                    result={buggedResult}
                    isSelected={
                        calculationMode === CalculationMode.BUGGED
                    }
                />

                <BonusAllocation
                    result={fixedResult}
                    isSelected={
                        calculationMode === CalculationMode.FIXED
                    }
                />
            </div>

            <div className="comparison-explanation">
                <span
                    className="explanation-diamond"
                    aria-hidden="true"
                />

                <p>{explanation}</p>
            </div>
        </section>
    )
}

export default BonusComparison