import ChoiceGroup from './ChoiceGroup.jsx'

import { CalculationMode } from '../rating/ratingModel.js'

import {
    activityLabels,
    calculationModeLabels
} from '../presentation/ratingDisplay.js'

function PartyConfiguration({
    activity,
    calculationMode,
    onActivityChange,
    onCalculationModeChange
}) {
    const isBugged = calculationMode === CalculationMode.BUGGED

    return (
        <section className="configuration-panel parchment-panel">
            <h2>Party configuration</h2>

            <ChoiceGroup
                name="activity"
                label="Activity"
                options={activityLabels}
                selectedValue={activity}
                onChange={onActivityChange}
            />

            <ChoiceGroup
                name="calculation-mode"
                label="Calculation"
                options={calculationModeLabels}
                selectedValue={calculationMode}
                onChange={onCalculationModeChange}
            />

            <div
                className={`mode-description ${isBugged ? 'is-bugged' : 'is-fixed'}`}
            >
                <p>
                    {isBugged
                        ? 'Every eligible entry is counted, including duplicate effects.'
                        : 'Each eligible effect is counted once, regardless of its source.'
                    }
                </p>
            </div>
        </section>
    )
}

export default PartyConfiguration