//@ts-nocheck
import { getMarker } from "./getMarker";
import { setMarkerSizeProps } from "./setMarkerSizeProps";

export default function getFrameMeasurements(
  frame: SceneNode,
  rootElementSize: number,
  units: string
) {
  const rightMarker = getMarker("right", "size");
  const bottomMarker = getMarker("bottom", "size");
  setMarkerSizeProps(
    rootElementSize,
    frame.height,
    rightMarker,
    units,
    "VERTICAL",
    frame,
    undefined,
    undefined
  );
  setMarkerSizeProps(
    rootElementSize,
    frame.width,
    bottomMarker,
    units,
    "HORIZONTAL",
    frame,
    undefined,
    undefined
  );
  rightMarker.resize(rightMarker.width, frame.height);
  rightMarker.x = frame.x + frame.width;
  rightMarker.y = frame.y;
  rightMarker.name = ".frame-size_left";
  bottomMarker.resize(frame.width, bottomMarker.height);
  bottomMarker.x = frame.x;
  bottomMarker.y = frame.y + frame.height;
  bottomMarker.name = ".frame-size_bottom";
  return [rightMarker, bottomMarker];
}
