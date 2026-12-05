# Emotion to motion, and the four acts of a move

Adapted from LottieFiles/motion-design-skill (`director/emotion-mapping.md` and `director/narrative-structure.md`, commit d77a9fc, MIT, Copyright (c) 2025 LottieFiles). Durations are converted to frames at 30 fps; the UI-only rows (form errors, hover states) and the colour-psychology table are dropped, because your colours come from `src/brand.ts`.

Use these to turn the brief's tone into numbers. Pick one row for the piece's motion language, not one per element.

## Emotion → motion

| Emotion | Character | Path | Easing | Frames at 30 fps |
|---|---|---|---|---|
| Joy, delight | Bouncy, arcs, overshoot | Curved, upward | back-out / spring with low damping | 6–12 |
| Calm | Smooth, flowing | Gentle curves | sine in-out | 15–30 |
| Urgency | Sharp, fast, direct | Straight lines | ease-out | 3–6 |
| Weight, seriousness | Slow, downward | Drooping curves | cubic in-out | 18–36 |
| Surprise, impact | Sudden, expanding | Radial outward | expo-out | 5–9 |
| Elegance, premium | Slow, controlled | Long smooth arcs | `Easing.bezier(0.4, 0, 0.2, 1)` | 12–21 |
| Playful | Bouncy, irregular | Arcs | back-out | 6–11 |
| Confidence | Direct, decisive | Straight, horizontal | ease-out | 6–12 |
| Curiosity | Exploratory | Mixed, circular | varied | 9–15 |

Most show promos sit in **confidence** with a little **delight** on the payoff beat.

## Path as meaning

| Path | Reads as |
|---|---|
| Angular, sharp | Tense, urgent, mechanical |
| Curved, smooth | Relaxed, friendly |
| Straight diagonal | Dynamic, purposeful |
| Up | Growth, achievement (metrics rising) |
| Down | Settling, gravity |
| Horizontal | Journey, progress (pipelines, steps) |
| Radial outward | Release, launch |
| Radial inward | Focus, convergence (many inputs → one result) |

## Four acts of one move

Every noticeable move (a card arriving, a chart building, a logo landing) has four parts. Split its frames like this:

| Move length | Anticipation | Action | Reaction | Resolution |
|---|---|---|---|---|
| 3–6 frames | skip | 60–70% | skip | 30–40% |
| 6–12 frames | 10–15% | 40–50% | 10–15% | 25–30% |
| 12–24 frames | 15–20% | 30–40% | 15–20% | 20–25% |
| 24+ frames | 20% | 30–35% | 15–20% | 25–30% |

- **Anticipation:** a small move against the main direction, or the context dimming. Skip it on tiny moves.
- **Action:** the move itself, carrying the emotion's easing.
- **Reaction:** shadows, neighbours and the background answer 2–6 frames after the main move. This is what makes a scene feel connected rather than a stack of layers.
- **Resolution:** the overshoot settles and opacity lands. Leave 3–6 frames of stillness before the next move; even 2 frames of settle changes the feel.

## By personality

| Personality | Anticipation | Action | Resolution |
|---|---|---|---|
| Playful | Exaggerated wind-up | Bouncy, overshoot | Wobble settle |
| Premium | Subtle tension | Smooth, controlled | Elegant ease |
| Corporate | Minimal or none | Direct, efficient | Clean stop |
| Energetic | Quick gather | Explosive | Fast snap |

## Patterns

- **Reveal:** dim and scale 95% → emerge to 100% → surroundings adjust → settled.
- **Departure:** gather (98%) → exit → close the gap → layout settles.
- **Transformation:** destabilise → morph → the new element appears → the new state breathes.
- **Celebration:** compress 2–3 frames → burst → settle → calm in the new state.
