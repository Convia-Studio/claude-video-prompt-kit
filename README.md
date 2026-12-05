# Claude Video Prompt Kit

The 83 prompts behind the [Convia Video Prompt Library](https://conviapro.com/tools/video-prompts?utm_source=github&utm_medium=repo&utm_campaign=video-prompt-kit), in a Remotion project that's ready for Claude Code. Every prompt made a real video you can watch first.

- **56 motion graphics** and **16 Model arena** prompts: paste one into Claude Code in this repo and it builds the video in [Remotion](https://www.remotion.dev) (React).
- **11 AI b-roll** prompts for Google's Veo, word for word as they were run.
- A **brand sheet** so every video comes out in your show's colours, fonts and voice.
- The **Claude Code skills** that make the results look designed rather than generated, credited to the people who wrote them.

## Quick start

You need Node 20+ and [Claude Code](https://claude.com/claude-code).

```bash
git clone https://github.com/Convia-Studio/claude-video-prompt-kit.git
cd claude-video-prompt-kit
npm install
npm run setup     # installs Remotion's official skills from remotion-dev/skills (see THIRD_PARTY.md)
npm run dev       # opens Remotion Studio with the Example video
```

Skills run with the same permissions as Claude Code, so it's worth a skim of `.claude/skills/` (and `.agents/skills/` after setup) before you start; they're all Markdown.

Then:

1. Fill in `brand-sheet.md` (show name, colours, fonts, voice) and copy the same values into `src/brand.ts`, or ask Claude Code to do it from the sheet.
2. Pick a prompt in [`prompts/`](prompts/), or watch them in the [library](https://conviapro.com/tools/video-prompts?utm_source=github&utm_medium=repo&utm_campaign=video-prompt-kit) first.
3. Open Claude Code here and paste it. Or just ask: *"make the domino run video for my show"*. The `video-prompt-pack` skill finds the prompt, applies your brand, builds it in `src/videos/<slug>/`, checks stills and renders it.
4. Render: `npx remotion render <id> out/<id>.mp4`.

For b-roll, paste the brand sheet and the prompt into Veo (Gemini app, Flow or Vertex AI). [`veo-prompt-guide.md`](veo-prompt-guide.md) explains how they're written so you can write your own. Veo charges per second, so try short drafts first.

## What's in here

| Path | What it is |
|---|---|
| `prompts/` | All 83 prompts as Markdown, plus `prompts.json` and `prompts.csv` |
| `brand-sheet.md` | Your show's look and voice, filled in once |
| `veo-prompt-guide.md` | How the b-roll prompts are built, part by part |
| `src/brand.ts` | The same brand values, for code. Every video reads from it |
| `src/videos/example/` | A six-second title card that proves the setup renders |
| `.claude/skills/` | The skills below |
| `public/sfx/` | Two CC0 sound effects to start with |

## Skills

| Skill | What it does | From |
|---|---|---|
| `video-prompt-pack` | Finds a prompt, applies your brand, builds or writes it | This repo |
| `remotion-motion-graphics` | Craft rules and a render-and-inspect loop | [haidrrrry/claude-remotion-skill](https://github.com/haidrrrry/claude-remotion-skill) |
| `animation-principles`, `beat-sync-editing`, `color-motion`, `motion-art-direction`, `shot-composition` | Easing, timing, cutting to the beat, colour, staging | [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills), with material from [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) and [annnguyentt/anatomy-reveal-skill](https://github.com/annnguyentt/anatomy-reveal-skill) |
| `remotion-*` (installed by `npm run setup`) | Remotion's official best practices, captions, rendering and more | [remotion-dev/skills](https://github.com/remotion-dev/skills) |

Details, commits and licences are in [THIRD_PARTY.md](THIRD_PARTY.md).

## Licences

- This repo's code, prompts and docs: [MIT](LICENSE). Use the prompts for your own videos, commercial or not.
- Sound effects in `public/sfx/` are CC0 (see [THIRD_PARTY.md](THIRD_PARTY.md)).
- Copied skills keep their own MIT licences (see each folder and [THIRD_PARTY.md](THIRD_PARTY.md)).
- **Remotion has its own licence.** It is free for individuals, small companies and non-profits; larger companies need a Remotion company licence. Check the current terms at [remotion.dev/license](https://www.remotion.dev/license) before you use it at work.
- The videos in the library are Convia's own work, shown so you can see what each prompt makes. They aren't part of this repo.

## Made by Convia

[Convia](https://conviapro.com/?utm_source=github&utm_medium=repo&utm_campaign=video-prompt-kit) turns each episode of your show into clips, posts, show notes and a campaign, and publishes them for you. Prefer the prompts as a download? [Get the pack by email](https://conviapro.com/tools/video-prompts?utm_source=github&utm_medium=repo&utm_campaign=video-prompt-kit#prompt-pack-heading).

Found a prompt that doesn't build? [Open an issue](https://github.com/Convia-Studio/claude-video-prompt-kit/issues) with the prompt's name and what went wrong.
