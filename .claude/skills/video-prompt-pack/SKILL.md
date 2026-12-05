---
name: video-prompt-pack
description: Make a short video for my show from one of the prompts in this repo. Use when I ask for a video, b-roll, a motion graphic, an intro, a sting or a Veo prompt "from the kit", "from the pack" or "in my brand", or name one of the videos in prompts/. Picks a prompt from prompts/prompts.json, applies brand-sheet.md and src/brand.ts, then builds it in Remotion or writes the Veo prompt.
---

# Video prompt pack

Every prompt in `prompts/prompts.json` (at the repo root) made a real video; the `url` field links
to it. `brand-sheet.md` (repo root) holds my show's name, colours, fonts and voice, and
`src/brand.ts` holds the same values for code.

<!-- Generated from the Convia Video Prompt Library. In a pull request, describe changes to this file rather than editing it (see CLAUDE.md). -->

## Steps

1. Read `brand-sheet.md` and `src/brand.ts`. If the sheet is still blank, ask me for the show
   name and two or three colours before going on, then fill in both files for next time.
2. Find the prompt. Match my request against `title`, `description` and `set` in
   `prompts/prompts.json`. If more than one fits, show me the best three (title, one line, url)
   and let me choose. If I pasted a prompt instead, use that.
3. Apply the brand: swap in my show's name, colours and fonts, and replace any mention of Convia
   with my show. Keep the prompt's length, shape and structure unless I ask otherwise.
4. Then, by `kind`:
   - `broll`: give me the finished prompt to paste into Veo, keeping its labelled parts (Camera,
     Subject, Scene, Lens, Light, Mood, Style, Audio). Put the colours in Light. If `needs` is set,
     tell me what to attach. Remind me Veo charges per second.
   - `motion` or `arena`: build it in this repo as a new folder under `src/videos/<slug>/`, and
     register it in `src/Root.tsx` with the prompt's length and shape (30 fps; 1080x1920 vertical,
     1920x1080 wide). Read colours and fonts from `src/brand.ts`. Check the real API of any
     package in node_modules before using it. If the prompt needs audio I haven't given you, use
     `public/sfx/` or synthesise it, and say so. Render stills at five or more frames
     (`npx remotion still <id> --frame=<n>`), fix anything clipped or unreadable, then render
     the video to `out/`.
5. Tell me what you changed from the original prompt.
