import RatingBreakdown from './RatingBreakdown.jsx'

import {
    activityLabels,
    calculationModeLabels,
    formatBonus
} from '../presentation/ratingDisplay.js'

function ConfirmedResult({ result }) {
    return (
        <section
            className="confirmed-panel"
            aria-labelledby="confirmed-heading"
        >
            <div className="confirmed-heading">
                <h2 id="confirmed-heading">
                    Confirmed selection
                </h2>

                <span className="confirmed-badge">
                    Confirmed
                </span>
            </div>

            <dl className="confirmed-statistics">
                <div>
                    <dt>Activity</dt>
                    <dd>
                        {activityLabels[result.activity]}
                    </dd>
                </div>

                <div>
                    <dt>Calculation</dt>
                    <dd>
                        {calculationModeLabels[result.calculationMode]}
                    </dd>
                </div>

                <div>
                    <dt>Base rating</dt>
                    <dd>{result.baseRating}</dd>
                </div>

                <div>
                    <dt>Uncapped</dt>
                    <dd>{result.uncappedRating}</dd>
                </div>

                <div>
                    <dt>Applied bonus</dt>
                    <dd>
                        {formatBonus(result.totalBonus)}
                    </dd>
                </div>

                <div className="confirmed-final-rating">
                    <dt>Final rating</dt>
                    <dd>{result.finalRating}</dd>
                </div>
            </dl>

            <details className="confirmed-details">
                <summary>
                    View confirmed breakdown
                </summary>

                <RatingBreakdown
                    result={result}
                    label="Confirmed bonus contributions"
                />
            </details>
        </section>
    )
}

export default ConfirmedResult