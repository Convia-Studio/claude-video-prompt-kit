import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Circle, Rect } from "@remotion/shapes";
import { brand } from "../../brand";

/**
 * A six-second title card that proves the project renders, in the colours and fonts from
 * src/brand.ts. Safe to delete once you have your own videos.
 */
export const Example: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height);

  const enter = (delay: number) =>
    spring({ frame: frame - delay, fps, config: brand.springs.snappy });
  const title = enter(10);
  const tagline = enter(22);
  const bar = spring({ frame: frame - 4, fps, config: brand.springs.smooth });
  const drift = interpolate(frame, [0, 180], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exit = interpolate(frame, [160, 180], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: brand.colors.background, opacity: exit }}>
      <AbsoluteFill
        style={{
          transform: `translate(${unit * 0.32}px, ${unit * (-0.18 + drift * 0.06)}px) scale(${0.6 + bar * 0.4})`,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Circle radius={unit * 0.34} fill={brand.colors.primary} opacity={0.14} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          transform: `translate(${-unit * 0.42}px, ${unit * (0.26 - drift * 0.05)}px) rotate(${-12 + drift * 8}deg) scale(${bar})`,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Rect width={unit * 0.22} height={unit * 0.22} cornerRadius={unit * 0.03} fill={brand.colors.secondary} opacity={0.22} />
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "center", padding: unit * 0.12 }}>
        <div
          style={{
            width: unit * 0.12 * bar,
            height: unit * 0.012,
            borderRadius: unit * 0.006,
            backgroundColor: brand.colors.accent,
            marginBottom: unit * 0.04,
          }}
        />
        <div
          style={{
            fontFamily: brand.fonts.headline,
            fontWeight: 700,
            fontSize: unit * 0.13,
            lineHeight: 1,
            color: brand.colors.text,
            letterSpacing: "-0.02em",
            opacity: title,
            transform: `translateY(${(1 - title) * unit * 0.06}px) scale(${0.94 + title * 0.06})`,
            transformOrigin: "left center",
          }}
        >
          {brand.name}
        </div>
        <div
          style={{
            fontFamily: brand.fonts.body,
            fontWeight: 400,
            fontSize: unit * 0.045,
            color: brand.colors.mutedText,
            marginTop: unit * 0.03,
            opacity: tagline,
            transform: `translateY(${(1 - tagline) * unit * 0.04}px)`,
          }}
        >
          {brand.tagline}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
