//@ts-nocheck
import { getMarkerShift } from "./tns_subFunctions";
import { getMarker } from "./getMarker";
import { setMarkerSizeProps } from "./setMarkerSizeProps";

function buildMarksForVertical(
  frame,
  elementsDimensions,
  xPos,
  rootElementSize,
  units
) {
  const spacings = [];

  elementsDimensions.forEach((element, index, array) => {
    if (index < array.length - 1) {
      const space = array[index + 1][0] - array[index][1];
      if (space > 0) {
        const marker = getMarker("right");
        marker.x = xPos;
        marker.y = array[index][1];
        // setMarkerProps(marker, space);
        setMarkerSizeProps(
          rootElementSize,
          space,
          marker,
          units,
          "VERTICAL",
          frame,
          frame,
          "itemSpacing"
        );
        const shift = getMarkerShift(marker);
        marker.resize(frame.width + shift, space);
        marker.name = `.spacing-marker-${index + 1}_vertical`;
        spacings.push(marker);
      }
    }
  });
  if (spacings.length > 0) {
    const spacingGroup = figma.group(spacings, frame.parent);
    spacingGroup.name = "spacings";
  }
  return spacings;
}

export { buildMarksForVertical };
