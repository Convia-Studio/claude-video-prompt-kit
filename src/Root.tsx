import { Composition, Folder } from "remotion";
import { brand } from "./brand";
import { Example } from "./videos/example/Example";

/**
 * Every video is registered here. Claude Code adds each new one as src/videos/<slug>/ and a
 * <Composition> below: 30 fps, 1920x1080 for wide (16:9) or 1080x1920 for vertical (9:16).
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Examples">
        <Composition
          id="Example"
          component={Example}
          durationInFrames={6 * brand.fps}
          fps={brand.fps}
          width={1920}
          height={1080}
        />
        <Composition
          id="Example-Vertical"
          component={Example}
          durationInFrames={6 * brand.fps}
          fps={brand.fps}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
