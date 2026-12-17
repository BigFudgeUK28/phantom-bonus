import {
    contributionReasonLabels,
    formatBonus
} from '../presentation/ratingDisplay.js'

function RatingBreakdown({
    result,
    label = 'Live bonus contributions'
}) {
    return (
        <section className="breakdown-panel parchment-panel">
            <div className="breakdown-heading">
                <h2>Bonus breakdown</h2>

                <div className="bonus-cap">
                    Bonus cap

                    <strong>
                        {formatBonus(result.bonusCap)}
                    </strong>
                </div>
            </div>

            <div
                className="table-container"
                role="region"
                aria-label={label}
                tabIndex={0}
            >
                <table
                    className="breakdown-table"
                    aria-label={label}
                >
                    <thead>
                        <tr>
                            <th scope="col">Effect</th>
                            <th scope="col">Available</th>
                            <th scope="col">Uncapped</th>
                            <th scope="col">Applied</th>
                            <th scope="col">Reason</th>
                        </tr>
                    </thead>

                    <tbody>
                        {result.breakdown.map((contribution) => (
                            <tr key={contribution.entryId}>
                                <th scope="row">
                                    <span className="effect-name">
                                        {contribution.displayName}
                                    </span>

                                    <span className="effect-id">
                                        ID: {contribution.effectId}
                                    </span>
                                </th>

                                <td>
                                    {formatBonus(contribution.availableBonus)}
                                </td>

                                <td>
                                    {formatBonus(contribution.uncappedBonus)}
                                </td>

                                <td className="applied-value">
                                    {formatBonus(contribution.appliedBonus)}
                                </td>

                                <td>
                                    <span
                                        className={`reason-badge reason-${contribution.reason}`}
                                    >
                                        {contributionReasonLabels[contribution.reason]}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                    <tfoot>
                        <tr>
                            <th scope="row">
                                Total bonus
                            </th>

                            <td>
                                {formatBonus(result.totalAvailableBonus)}
                            </td>

                            <td>
                                {formatBonus(result.uncappedBonus)}
                            </td>

                            <td className="applied-value">
                                {formatBonus(result.totalBonus)}
                            </td>

                            <td></td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </section>
    )
}

export default RatingBreakdown