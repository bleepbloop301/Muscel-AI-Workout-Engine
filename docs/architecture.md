# Architecture Overview

Muscel's private production app has more infrastructure than this public repo. This document summarizes the product architecture at a safe level.

## Inputs

- User profile: age, gender, bodyweight, experience level.
- Goal: strength, hypertrophy, or endurance.
- Weekly availability: which days can become training days and how long sessions can be.
- Exercise access: exact exercises the user can perform, grouped by muscle group.
- Optional condition note: user-provided context that can alter the generated plan in the private app.

## Routine Generation

The public sample engine uses deterministic logic:

1. Validate at least one available exercise and at least two training days.
2. Filter the exercise catalog to selected exercises.
3. Spread available muscle groups across training days.
4. Estimate a starting 1RM from bodyweight, experience, goal, and exercise group.
5. Convert estimated 1RM into conservative, realistic, and reach working-set targets.

The private product includes additional ML/AI validation layers and stricter routine constraints.

## Projection Logic

The public projection sample demonstrates the same product concept in simplified form:

- Convert every set to estimated 1RM using the Epley formula.
- Average sets by date.
- Fit a conservative trend over recent training.
- Generate three bands: conservative, realistic, reach.
- Convert projected 1RM targets back into user-facing weight x reps goals.

## Routine vs Independent Logs

Muscel treats routine logs and independent logs separately so one path does not distort the other. Routine goals are tied to the next scheduled appearance in the routine. Independent goals use a cadence estimate based on the user's own logging rhythm.
