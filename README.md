# Muscel AI Workout Engine — Product Case Study

Public, sanitized case-study repo for **Muscel**, a workout app that generates personalized routines, tracks set-by-set performance, and projects future lifting goals.

This repository is intentionally **not** the private production app. It contains a safe, standalone version of the core product logic: exercise availability, routine planning, set-level progression projections, sample inputs, and example outputs.

## What This Shows

- Personalized routine generation from age, gender, bodyweight, goal, training availability, and exercise access.
- Equipment-aware exercise selection so generated plans only use movements the user can actually perform.
- Routine customization rules for swapping exercises within compatible muscle/movement buckets.
- Set-by-set goal generation using estimated 1RM math.
- Independent logging cadence using a simple EMA-style expected next workout date.
- Public example inputs and outputs with no private users, keys, tokens, model weights, or backend URLs.

## Product Media

The `media/` folder includes the public-facing product materials used alongside this case study:

- `media/Muscel_Pitch_Deck.pptx` — pitch deck.
- `media/demo.MOV` — app demo video.
- `media/team-video.MOV` — team/product video.

## Screenshots

Add product screenshots or App Store screenshots to `docs/screenshots/`.

Suggested files:

| Screen | Suggested path |
| --- | --- |
| Onboarding / routine inputs | `docs/screenshots/onboarding.png` |
| Generated routine page | `docs/screenshots/routine.png` |
| Growth projection chart | `docs/screenshots/growth.png` |
| History / logged workouts | `docs/screenshots/history.png` |

```md
![Onboarding](docs/screenshots/onboarding.png)
![Generated routine](docs/screenshots/routine.png)
![Growth projection](docs/screenshots/growth.png)
```

## Repository Structure

```text
.
├── README.md
├── package.json
├── src/
│   ├── exerciseCatalog.js
│   ├── routineEngine.js
│   ├── progressionProjection.js
│   └── index.js
├── examples/
│   ├── sample-user-input.json
│   ├── sample-routine-output.json
│   └── sample-projection-output.json
├── media/
│   ├── Muscel_Pitch_Deck.pptx
│   ├── demo.MOV
│   └── team-video.MOV
└── docs/
    ├── architecture.md
    ├── privacy-and-sanitization.md
    └── screenshots/
```

## Quick Start

```bash
npm install
npm run demo
```

The demo reads `examples/sample-user-input.json`, generates a sample routine, computes projection goals from sample logs, and prints a sanitized result.

## Example Product Flow

1. User selects profile data and available exercises.
2. Engine filters exercises to what the user can access.
3. Routine generator spreads training across available days and goal-specific set/rep ranges.
4. User logs workout sets.
5. Projection engine converts sets to estimated 1RM and creates conservative, realistic, and reach goals.
6. Future goals are placed on the next scheduled routine date or the independent logging cadence date.

## Privacy / Safety

This public repo excludes:

- Supabase URLs, anon keys, service-role keys, API keys, auth logic, and private endpoints.
- Production database schema details beyond high-level concepts.
- Real user data, emails, IDs, workout logs, account metadata, or analytics.
- Proprietary notebook prompts, private model artifacts, and deployment configuration.

See `docs/privacy-and-sanitization.md` for details.

## Why This Exists

Muscel is a real product. This repo gives reviewers, collaborators, and recruiters a clean view of the engineering and product thinking without exposing the private production app.
