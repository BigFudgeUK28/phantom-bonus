# The Phantom +8

[![Test and deploy](https://github.com/BigFudgeUK28/phantom-bonus/actions/workflows/deploy.yaml/badge.svg)](https://github.com/BigFudgeUK28/phantom-bonus/actions/workflows/deploy.yaml)

An interactive RPG party rating simulator demonstrating how a bonus
cap can conceal a calculation defect.

Built with JavaScript, React and Vitest.

[Live demonstration](https://BigFudgeUK28.github.io/phantom-bonus/)

![The Phantom +8 application overview](docs/images/overview.png)

## The problem

An adventuring party receives a rating bonus from a banner.

The banner is referenced through two independent sources, the
party's equipment and its captain. Both references represent the
same underlying effect.

A defective calculation counts the effect twice.

Under certain conditions, a maximum bonus cap conceals the mistake,
allowing an incorrect calculation to produce the expected final
rating.

This project explores how that defect can be reproduced, identified,
corrected and protected against through regression testing.

## Try it yourself

1. Select Expedition.
2. Switch between Bugged and Fixed.
3. Observe that both calculations produce a final rating of 110.
4. Compare the individual bonus contributions.
5. Switch to Duel.
6. Observe that the defective calculation now produces an additional
   two rating points.

You can also confirm a selection and experiment with different
configurations while preserving the original result.

## Party configuration

| Attribute | Value |
|---|---:|
| Base rating | 100 |
| Equipment banner | +8 |
| Captain banner | +8 |
| Expedition rations | +4 |
| Maximum combined bonus | +10 |

Both banner entries share the same effect ID.

Expedition rations are only eligible during expeditions.

## The hidden defect

During an expedition, both calculation implementations reach the
maximum bonus allowance.

| Applied contribution | Bugged | Fixed |
|---|---:|---:|
| Equipment banner | +8 | +8 |
| Captain banner | +2 | +0 |
| Expedition rations | +0 | +2 |
| Uncapped rating | 120 | 112 |
| Final rating | **110** | **110** |

![Expedition calculation comparison](docs/images/expedition-comparison.png)

The defective implementation allows the duplicate banner to consume
the remaining bonus allowance before the rations are processed.

A test checking only the final rating would pass in both cases.

## The exposed defect

During a duel, expedition rations are ineligible.

The duplicate contribution now changes the final rating.

| Applied contribution | Bugged | Fixed |
|---|---:|---:|
| Equipment banner | +8 | +8 |
| Captain banner | +2 | +0 |
| Expedition rations | +0 | +0 |
| Uncapped rating | 116 | 108 |
| Final rating | **110** | **108** |

![Duel calculation comparison](docs/images/duel-comparison.png)

The duplicate introduces eight additional rating points before
the cap is applied. Two of those points survive the cap.

## The solution

Each effect entry contains two independent identifiers.

| Property | Responsibility |
|---|---|
| `entryId` | Identifies an individual source of a bonus |
| `effectId` | Identifies the underlying gameplay effect |

The corrected calculation uses a JavaScript Set to track the effect
IDs already counted during the current calculation.

```javascript
const countedEffectIds = new Set()

function tryRegisterEffect(effectId) {
    if (countedEffectIds.has(effectId)) {
        return false
    }

    countedEffectIds.add(effectId)

    return true
}
```

Effects are processed in their supplied order.

1. Determine activity eligibility.
2. Check whether the underlying effect has already been counted.
3. Calculate the remaining bonus allowance.
4. Apply the permitted contribution.
5. Record the contribution and its explanation.

Eligibility is evaluated first so that an ineligible entry cannot
prevent a later eligible entry from contributing.

The deliberately defective implementation shares the same calculation
engine but accepts every eligible effect.

## Regression testing

The original defect illustrates the limitations of testing only
aggregate results.

For example, the following assertion passes for both implementations
during an expedition.

```javascript
expect(result.finalRating).toBe(110)
```

The regression test also verifies the individual contributions.

```javascript
expect(equipmentBanner.appliedBonus).toBe(8)

expect(captainBanner.appliedBonus).toBe(0)
expect(captainBanner.reason).toBe(ContributionReason.DUPLICATE)

expect(rations.appliedBonus).toBe(2)

expect(result.uncappedRating).toBe(112)
```

These assertions detect the duplicate contribution even when the
final rating remains unchanged.

The automated test suite also covers:

- Duplicate effect prevention.
- Independent effects sharing the same display name.
- Activity eligibility and business rule precedence.
- Partial bonus application.
- Zero bonus caps.
- Empty effect collections.
- Effect processing order.
- Input immutability.
- Independent calculation instances.
- React component rendering.
- User interactions and confirmation snapshots.
- Visual allocation calculations.

## Architecture

The calculation engine is implemented independently of React.

Both calculation modes return a complete result containing the
rating, bonus totals and individual contribution breakdown.

The interface consumes these results directly.

| Location | Responsibility |
|---|---|
| `src/rating/` | Data model and calculation engine |
| `src/examples/` | Deliberately defective implementation |
| `src/presentation/` | Formatting and comparison utilities |
| `src/components/` | Reusable React components |
| `src/App.jsx` | Application state and orchestration |

### State management

React maintains three pieces of application state.

- Selected activity.
- Selected calculation mode.
- Confirmed calculation snapshot.

The live preview and comparison results are derived from the
current configuration.

Confirming a selection creates an independent snapshot using
`structuredClone()`. Subsequent preview changes leave the
confirmed result unchanged.

### Performance

The calculation engine processes each supplied effect once.

Duplicate detection uses a Set, giving the corrected implementation
expected linear time complexity relative to the number of effects.

## Technology

- JavaScript
- React
- Vite
- Vitest
- React Testing Library
- jsdom
- Oxlint
- CSS
- SVG

## Running locally

### Prerequisites

The project was developed using Node.js 26 LTS and npm 11.

### Installation

```bash
git clone https://github.com/BigFudgeUK28/phantom-bonus.git
cd phantom-bonus
npm ci
npm run dev
```

Open the local URL displayed in the terminal.

On Windows, use `npm.cmd` if PowerShell blocks the default
npm script launcher.

### Available commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run the automated test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Check code quality |
| `npm run build` | Generate a production build |
| `npm run preview` | Preview the production build |

## Scope and limitations

The simulator uses a fixed fictional party configuration to isolate
the calculation defect.

The calculation engine assumes valid input data, non-negative bonuses
and a non-negative bonus cap.

Confirmed results are stored in memory for the current session.
Refreshing the page resets the application.

All gameplay mechanics and example data are fictional.