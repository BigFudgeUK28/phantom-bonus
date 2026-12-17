import ActivityEmblem from './ActivityEmblem.jsx'

import {
    activityLabels,
    calculationModeLabels,
    formatBonus
} from '../presentation/ratingDisplay.js'

function RatingPreview({ result }) {
    const activityName = activityLabels[result.activity]

    const modeName =
        calculationModeLabels[result.calculationMode]

    return (
        <section className="preview-panel">
            <div className="preview-heading">
                <h2>Live preview</h2>

                <span className="live-indicator">
                    Live
                </span>
            </div>

            <div className="preview-content">
                <div
                    className="preview-rating"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    <p className="preview-selection">
                        {activityName} · {modeName}
                    </p>

                    <div className="rating-value">
                        {result.finalRating}
                    </div>

                    <p className="rating-caption">
                        Party rating
                    </p>
                </div>

                <ActivityEmblem
                    key={result.activity}
                    activity={result.activity}
                />
            </div>

            <dl className="rating-statistics">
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
                    <dd>{formatBonus(result.totalBonus)}</dd>
                </div>
            </dl>
        </section>
    )
}

export default RatingPreview