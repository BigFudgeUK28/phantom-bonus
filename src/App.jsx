import { useState } from 'react'

import {
    Activity,
    CalculationMode
} from './rating/ratingModel.js'

import { createDefaultParty } from './rating/createDefaultParty.js'
import { calculateRating } from './rating/calculateRating.js'

import {
    calculateBuggedRating
} from './examples/calculateBuggedRating.js'

import PartyConfiguration from './components/PartyConfiguration.jsx'
import RatingPreview from './components/RatingPreview.jsx'
import RatingBreakdown from './components/RatingBreakdown.jsx'
import BonusComparison from './components/BonusComparison.jsx'
import ConfirmationControls from './components/ConfirmationControls.jsx'
import ConfirmedResult from './components/ConfirmedResult.jsx'

import './App.css'

function App() {
    const [activity, setActivity] = useState(
        Activity.EXPEDITION
    )

    const [calculationMode, setCalculationMode] = useState(
        CalculationMode.FIXED
    )

    const [confirmedResult, setConfirmedResult] = useState(null)

    const party = createDefaultParty()

    const buggedResult = calculateBuggedRating(party, activity)

    const fixedResult = calculateRating(party, activity)

    const preview = calculationMode === CalculationMode.BUGGED
        ? buggedResult
        : fixedResult

    const hasConfirmedResult = confirmedResult !== null

    const isCurrentSelectionConfirmed =
        hasConfirmedResult &&
        confirmedResult.activity === activity &&
        confirmedResult.calculationMode === calculationMode

    function handleConfirmSelection() {
        const snapshot = structuredClone(preview)

        setConfirmedResult(snapshot)
    }

    return (
        <main className="application">
            <header className="application-header">
                <p className="eyebrow">
                    Party rating simulator
                </p>

                <h1>The Phantom +8</h1>

                <p className="application-description">
                    Two banners share a single effect. Switch between
                    Expedition and Duel to discover when counting it
                    twice changes the outcome.
                </p>

                <a
                    className="comparison-link"
                    href="#comparison"
                >
                    Explore the defect ↓
                </a>
            </header>

            <section aria-label="Live calculation">
                <div className="dashboard">
                    <PartyConfiguration
                        activity={activity}
                        calculationMode={calculationMode}
                        onActivityChange={setActivity}
                        onCalculationModeChange={setCalculationMode}
                    />

                    <RatingPreview result={preview} />
                </div>

                <RatingBreakdown result={preview} />
            </section>

            <div id="comparison">
                <BonusComparison
                    buggedResult={buggedResult}
                    fixedResult={fixedResult}
                    calculationMode={calculationMode}
                />
            </div>

            <ConfirmationControls
                hasConfirmedResult={hasConfirmedResult}
                isCurrentSelectionConfirmed={isCurrentSelectionConfirmed}
                onConfirm={handleConfirmSelection}
            />

            {hasConfirmedResult && (
                <ConfirmedResult result={confirmedResult} />
            )}

            <footer className="application-footer">
                <span>The Phantom +8</span>

                <span>
                    An interactive demonstration of duplicate
                    effect detection.
                </span>
            </footer>
        </main>
    )
}

export default App