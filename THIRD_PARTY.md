# Third-party material

Everything in this repo is MIT (see `LICENSE`, © Convia Studio, Inc.) except what is listed here. Skills from other repositories keep their own licence, in a `LICENSE` file inside each skill folder. Thank you to everyone below: these skills are a big part of why the prompts work.

## Skills copied into `.claude/skills/`

Each folder keeps its upstream `LICENSE` and a `SOURCE.md` saying exactly what was taken and what changed.

| Skill | From | Commit | Licence | What we changed |
|---|---|---|---|---|
| `animation-principles` | [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills) | `3c129f7` | MIT, © 2026 iart.ai | Added a short "In this repo" note pointing at `src/brand.ts`; removed marketing footers |
| `beat-sync-editing` | [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills) | `3c129f7` | MIT, © 2026 iart.ai | As above. Added `references/product-reveal-rhythm.md`, adapted from [annnguyentt/anatomy-reveal-skill](https://github.com/annnguyentt/anatomy-reveal-skill) (`references/shots.md`, MIT, © 2026 Ann Nguyen; see `LICENSE-annnguyentt`) and retargeted to Remotion |
| `color-motion` | [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills) | `3c129f7` | MIT, © 2026 iart.ai | "In this repo" note; marketing footers removed |
| `motion-art-direction` | [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills) | `3c129f7` | MIT, © 2026 iart.ai | As above. Added `references/emotion-and-acts.md`, adapted from [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) (`director/emotion-mapping.md`, `director/narrative-structure.md`, commit `d77a9fc`, MIT, © 2025 LottieFiles; see `LICENSE-LottieFiles`), converted to frames |
| `shot-composition` | [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills) | `3c129f7` | MIT, © 2026 iart.ai | "In this repo" note; marketing footers removed |
| `remotion-motion-graphics` | [haidrrrry/claude-remotion-skill](https://github.com/haidrrrry/claude-remotion-skill) | `1dcbe5e` | MIT, © 2025 haidrrrry | Description and setup step adapted; its `assets/theme.ts` dropped in favour of `src/brand.ts` |
| `video-prompt-pack` | This repo (Convia Studio) | | MIT | Generated from the Convia site; see the comment in the file |

## Skills installed by `npm run setup` (not in this repo)

| Skills | From | Why they aren't copied in |
|---|---|---|
| `remotion-best-practices`, `remotion-captions`, `remotion-create`, `remotion-docs`, `remotion-render`, `remotion-studio` and the rest of the set | [remotion-dev/skills](https://github.com/remotion-dev/skills), by the Remotion team | The repo has no licence file, so we don't redistribute it. `npm run setup` runs Remotion's own installer (`remotion skills add`), which fetches the current version into `.agents/skills/` and links it into `.claude/skills/`. Both are git-ignored. |

## Sound effects in `public/sfx/`

| File | Author | Source | Licence |
|---|---|---|---|
| `chime.mp3` | Jofae | [freesound.org/people/Jofae/sounds/380482](https://freesound.org/people/Jofae/sounds/380482) | CC0 |
| `shimmer-soft.mp3` | CJDeets | [freesound.org/people/CJDeets/sounds/449645](https://freesound.org/people/CJDeets/sounds/449645) | CC0 |

## Libraries

Installed from npm, under their own licences: [Remotion](https://www.remotion.dev/license) (see the note in the README), [GSAP](https://gsap.com/standard-license) (the no-charge GSAP Standard License, which includes the SplitText and DrawSVG plugins), React (MIT).
