import {
    calculationModeLabels,
    formatBonus
} from '../presentation/ratingDisplay.js'

import {
    getAllocationPercentage,
    getUnusedAllowance
} from '../presentation/allocationDisplay.js'

function BonusAllocation({ result, isSelected }) {
    const modeName = calculationModeLabels[result.calculationMode]

    const unusedAllowance = getUnusedAllowance(result)

    return (
        <article
            className={`allocation-card ${isSelected ? 'is-selected' : ''}`}
            aria-label={`${modeName} calculation`}
        >
            <div className="allocation-heading">
                <h3>{modeName}</h3>

                {isSelected && (
                    <span className="allocation-selected">
                        In preview
                    </span>
                )}
            </div>

            <div className="allocation-rating">
                <p className="allocation-score">
                    {result.finalRating} pts
                </p>

                <span className="allocation-uncapped">
                    {result.uncappedRating} before cap
                </span>
            </div>

            <div
                className="allocation-track"
                aria-hidden="true"
            >
                {result.breakdown.map((contribution) => {
                    const percentage = getAllocationPercentage(
                        contribution.appliedBonus,
                        result.bonusCap
                    )

                    return (
                        <span
                            key={contribution.entryId}
                            className="allocation-segment"
                            data-entry={contribution.entryId}
                            style={{ width: `${percentage}%` }}
                        />
                    )
                })}
            </div>

            <ul className="allocation-legend">
                {result.breakdown.map((contribution) => (
                    <li key={contribution.entryId}>
                        <span className="allocation-entry">
                            <span
                                className="allocation-swatch"
                                data-entry={contribution.entryId}
                                aria-hidden="true"
                            />

                            {contribution.displayName}
                        </span>

                        <strong>
                            {formatBonus(contribution.appliedBonus)}
                        </strong>
                    </li>
                ))}

                <li className="allocation-unused">
                    <span className="allocation-entry">
                        <span
                            className="allocation-swatch unused-swatch"
                            aria-hidden="true"
                        />

                        Unused allowance
                    </span>

                    <strong>{unusedAllowance}</strong>
                </li>
            </ul>
        </article>
    )
}

export default BonusAllocation