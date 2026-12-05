# claude-video-prompt-kit

A Remotion project for building the videos in `prompts/` with Claude Code.

- **Brand first.** Read `src/brand.ts` (and `brand-sheet.md`) before building anything. Use its colours, fonts and springs; never hard-code a new palette. If both are still the defaults ("Your Show"), ask for the show name and colours, then fill in both files.
- **Prompts** come from `prompts/` or from the user. The `video-prompt-pack` skill covers the whole flow: find the prompt, apply the brand, build, check, render.
- **Where videos go:** one folder per video in `src/videos/<slug>/`, registered in `src/Root.tsx`. 30 fps; 1920x1080 for wide, 1080x1920 for vertical.
- **Motion** is driven by `useCurrentFrame()`, `interpolate()` and `spring()`. No CSS animations or `requestAnimationFrame`; GSAP only through `@remotion/gsap`.
- **Check your work:** render stills at five or more frames (`npx remotion still <id> --frame=<n> out/<id>-<n>.png`), look at them, fix anything clipped, overlapping or unreadable, then render the video to `out/`.
- **Packages:** the `@remotion/*` packages the prompts use are already installed, all at one version. Add another with `npx remotion add <package>` so versions stay matched. Check a package's real API in `node_modules` before using it.
- **Skills:** `remotion-best-practices` and the other `remotion-*` skills arrive with `npm run setup`; if they're missing, tell the user to run it. For craft, use `remotion-motion-graphics`, `animation-principles`, `motion-art-direction`, `beat-sync-editing`, `color-motion` and `shot-composition`.
- **Generated files:** `prompts/`, `brand-sheet.md`, `veo-prompt-guide.md` and `.claude/skills/video-prompt-pack/` are generated from Convia's prompt library. Edit your copies freely. In a pull request to this repo, describe the change in the PR rather than editing these files; the maintainers make it at the source so the next sync keeps it.
- `npm run check` must pass: `tsc` and `remotion compositions`.
