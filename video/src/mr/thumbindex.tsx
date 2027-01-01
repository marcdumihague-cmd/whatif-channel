import React from "react";
import { Still, registerRoot } from "remotion";
import { Thumb } from "./Thumb";
registerRoot(() => <Still id="MirrorThumb" component={Thumb} width={1280} height={720} />);
