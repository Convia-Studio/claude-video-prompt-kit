/**
 * Your show's look, for code. Fill this in from brand-sheet.md (or ask Claude Code to do it).
 * Every video in src/videos/ reads its colours, fonts and timing from here, so changing this
 * file restyles all of them.
 */
import { loadFont as loadHeadline } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadBody } from "@remotion/google-fonts/Inter";

const headline = loadHeadline("normal", { weights: ["500", "700"], subsets: ["latin"] });
const body = loadBody("normal", { weights: ["400", "600"], subsets: ["latin"] });

export const brand = {
  /** Show name, as it appears on screen. */
  name: "Your Show",
  /** One line on what the show is about. */
  tagline: "Conversations worth replaying",
  colors: {
    /** Main colour: the one people should remember. */
    primary: "#7C9CFF",
    /** Second colour, for supporting shapes and highlights. */
    secondary: "#3DDC97",
    /** Accent, used sparingly: one hit per scene. */
    accent: "#FFB547",
    background: "#0D1017",
    surface: "#161B26",
    text: "#F4F6FB",
    mutedText: "#9AA3B5",
  },
  fonts: {
    headline: headline.fontFamily,
    body: body.fontFamily,
  },
  /** Spring presets for remotion's spring(). */
  springs: {
    /** Settles quickly with a touch of overshoot: entrances. */
    snappy: { damping: 14, stiffness: 160, mass: 0.8 },
    /** No overshoot: large moves and camera. */
    smooth: { damping: 200, stiffness: 100, mass: 1 },
  },
  fps: 30,
} as const;

export type Brand = typeof brand;
