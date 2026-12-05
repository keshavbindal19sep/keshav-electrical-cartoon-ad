import React from "react";
import {Composition} from "remotion";
import {KeshavAd} from "./Video";

export const Root = () => (
  <Composition
    id="KeshavAd"
    component={KeshavAd}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
