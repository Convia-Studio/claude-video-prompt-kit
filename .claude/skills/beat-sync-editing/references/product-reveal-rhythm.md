# Product reveal rhythm: drift, whip, hold

Adapted from annnguyentt/anatomy-reveal-skill (`references/shots.md`, MIT, Copyright (c) 2026 Ann Nguyen). The original films a 3D object; here it is retargeted to Remotion product videos, where the "object" is an app screen, a device frame or a 3D scene, and the "camera" is a scale/translate on a container.

A reveal reads as one continuous take: **drift, whip, hold**, repeated, then a pull-out to the whole thing and a still hero at the end. Whips are short and heavily blurred, holds are long enough to read, and the only true stillness is the last second.

## Beat sheet (10 s base, 300 frames)

| Frames | Beat | What it shows |
|---|---|---|
| 0–49 | **Arrive** | The whole screen or device enters at an angle (slight rotation, about 60% of the frame width) and rights itself. Slow start, fastest mid-way, settling. |
| 49–52 | Breath | A tiny drift. |
| 52–59 | **Whip 1** | Onto the richest detail at 4–8× (e.g. the campaign list). |
| 59–83 | **Macro slide** | A slow slide across that detail. |
| 83–90 | **Whip 2** | To a second detail: a chart, a status pill, a platform row. |
| 90–120 | **Hold** | That detail large, slow push in. Something on it moves (a number counts up, a pill turns to "Scheduled"). |
| 120–127 | **Whip 3** | To a control (a button, a toggle). |
| 127–148 | **Hold** | The control acts: it's pressed, it toggles. |
| 148–155 | **Whip 4** | To the feature. |
| 155–192 | **Feature** | Something real happens and comes back: the thing the video is about. |
| 192–206 | **Pull out** | Back to the whole screen. |
| 208–220 | **Explode** (optional) | Panels separate in depth (ease-out). In 2D: cards lift apart with shadows. |
| 220–248 | **Hold** | Apart, drifting slowly. |
| 248–267 | **Reassemble** | Back together while turning to face the viewer. |
| 267–300 | **Hero** | Front on, about 75% of the width, a slow push that eases out to stillness. Logo or line here. |

Adapt the details and the feature to the product; keep the rhythm. Whips are about 7 frames (0.24 s); holds are 18–30 frames.

## Changing the length

Write the keys once on the 300-frame base, then retime:
- segments that **ease into a whip keep their length**;
- every other segment stretches or shrinks by the same factor.

A longer film then breathes instead of playing in slow motion, and a shorter one doesn't turn whips into jumps. Below about 3 s the holds are too short to read. Above about 12 s add beats (a second macro pass, a second feature, a longer drifting hold) rather than slowing everything.

On a music grid, land each whip's end on a beat and let holds span whole beats (see the BPM tables in `editing-techniques.md`).

## Motion blur on whips

Wrap the moving container in `@remotion/motion-blur`'s `CameraMotionBlur` only during whips. Scale the sample count with how far the picture moves in one frame: roughly `ceil(pixelsMovedPerFrame / 8)`, capped around 10, with a 180–360° shutter. A fixed low sample count shows separate copies on fast whips; a high one on slow drifts just costs render time.

## Framing

Never guess a zoom target. Render stills of candidate framings (`npx remotion still <id> --frame=<n>`), pick, then write them into the keys. Check every delivered ratio: wide shots may need to zoom out in 16:9 so the whole screen fits, while macros keep their zoom.
