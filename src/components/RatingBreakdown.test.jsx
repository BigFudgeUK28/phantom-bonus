import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'

import RatingBreakdown from './RatingBreakdown.jsx'

import { Activity } from '../rating/ratingModel.js'
import { createDefaultParty } from '../rating/createDefaultParty.js'
import { calculateRating } from '../rating/calculateRating.js'

import {
    calculateBuggedRating
} from '../examples/calculateBuggedRating.js'

describe('RatingBreakdown', () => {

    test('renders every default party effect', () => {
        const party = createDefaultParty()

        const result = calculateRating(
            party,
            Activity.EXPEDITION
        )

        const html = renderToStaticMarkup(
            <RatingBreakdown result={result} />
        )

        expect(html).toContain('Equipment banner')
        expect(html).toContain('Captain banner')
        expect(html).toContain('Expedition rations')
    })

    test('displays duplicate effects in the corrected calculation', () => {
        const party = createDefaultParty()

        const result = calculateRating(
            party,
            Activity.EXPEDITION
        )

        const html = renderToStaticMarkup(
            <RatingBreakdown result={result} />
        )

        expect(html).toContain('Duplicate effect')
        expect(html).toContain('Bonus cap reached')
    })

    test('does not label effects as duplicates in the bugged calculation', () => {
        const party = createDefaultParty()

        const result = calculateBuggedRating(
            party,
            Activity.EXPEDITION
        )

        const html = renderToStaticMarkup(
            <RatingBreakdown result={result} />
        )

        expect(html).not.toContain('Duplicate effect')
        expect(html).toContain('Bonus cap reached')
    })

    test('displays ineligible effects during a duel', () => {
        const party = createDefaultParty()

        const result = calculateRating(
            party,
            Activity.DUEL
        )

        const html = renderToStaticMarkup(
            <RatingBreakdown result={result} />
        )

        expect(html).toContain('Ineligible')
    })

})