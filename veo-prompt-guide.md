# How the Veo b-roll prompts are written

Every b-roll prompt in the pack is written the same way: one labelled part per line of the shot. Keeping the parts makes results more predictable and makes it easy to change one thing at a time.

| Part | What goes in it |
| --- | --- |
| Camera | How the camera moves (or doesn't) and how long the shot holds. One move per clip. |
| Subject | What we look at, described plainly, including what it is doing. |
| Scene | Where it happens and what surrounds the subject. |
| Lens | Focal length, depth of field and focus behaviour: macro, wide, rack focus. |
| Light | Light sources, direction and colour. This is where your brand colours go. |
| Mood | The feeling of the shot in a few words. |
| Style | The look: cinematic, documentary, grain, colour grade, and what to avoid (text, logos). |
| Temporal | How time behaves: real time, slow motion, a loop that ends where it starts. |
| Audio | What we hear. Veo generates sound, so say what you want, or ask for silence. |

## Tips

- Keep each clip to one idea and one camera move. Six to eight seconds is plenty.
- Put your brand colours in **Light**, not in the subject, so the shot stays natural.
- Say what you don't want in **Style**: no on-screen text, no logos, no visible app screens.
- To show a real person, use a reference image of them; don't describe a real person's face.
- Change one part, regenerate, compare. Veo charges per second, so try short drafts first.

## Example: Flowing light ribbons

Watch it: https://conviapro.com/tools/video-prompts/brand-plate-flow?utm_source=github&utm_medium=repo&utm_campaign=video-prompt-kit

- **Camera:** locked-off, a perfectly still frame for the full eight seconds; all motion comes from the subject.
- **Subject:** abstract, slow-flowing ribbons of soft light drift from lower left to upper right across a deep navy background, like silk in slow motion. The ribbons are luminous teal-cyan with occasional threads of soft violet and a faint warm amber glint where they overlap. Tiny dust-like particles float slowly through the depth of the frame.
- **Scene:** pure abstract space with no objects and no horizon, and calm, empty dark space in the centre of frame where a headline could sit later.
- **Lens:** shallow depth of field, ribbons nearest the camera melt into soft bokeh.
- **Light:** the ribbons are the only light source, glowing gently with a subtle bloom.
- **Mood:** calm, premium, a modern technology brand, unhurried.
- **Style:** high-end 3D motion design render, smooth and clean, no grain.
- **Temporal:** very slow continuous motion with no cuts, ending in a similar state to how it begins so it can loop.
- **Audio:** a low, soft ambient drone with no melody.
