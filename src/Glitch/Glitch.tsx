import {
  AbsoluteFill,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/NotoSansMono";

const { fontFamily } = loadFont();

export function Glitch(props: { text: string }) {
  const vc = useVideoConfig();
  const frame = useCurrentFrame();

  function makeShadow(color: string) {
    const maxOffset = 5;
    const offsetX = (maxOffset * -1) +
      maxOffset * 2 * random(`x${color}${frame}`);
    const offsetY = (maxOffset * -1) +
      maxOffset * 2 * random(`y${color}${frame}`);
    return `${offsetX}px ${offsetY}px 0px ${color}`;
  }

  const headingStyle: React.CSSProperties = {
    color: "#fff",
    position: "absolute",
    fontSize: "100px",
    width: "100%",
    textAlign: "center",
    fontFamily,
    top: (vc.height / 2) - 128,
    textShadow: `${makeShadow("red")}, ${makeShadow("cyan")}`,
  };

  const progress = frame / (vc.durationInFrames - vc.fps);
  const text = props.text.split("").map((letter, index) => {
    if (progress > (index + 1) / props.text.length) {
      return letter;
    }
    return `${Math.round(random("n" + index + frame))}`;
  }).join("");

  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        <h1 style={headingStyle}>{text}</h1>
      </AbsoluteFill>
    </>
  );
}
