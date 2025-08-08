import "./index.css";
import { Composition } from "remotion";
import { Glitch } from "./Glitch/Glitch";
import { z } from "zod";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Glitch"
        component={Glitch}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        schema={z.object({
          text: z.string(),
        })}
        defaultProps={{
          text: "Austin was here",
        }}
      />
    </>
  );
};
