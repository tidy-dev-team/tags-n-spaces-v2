//@ts-nocheck
import { getMarker } from "./getMarker";
import { setMarkerSizeProps } from "./setMarkerSizeProps";

function buildMarksForHorizontal(
  frame,
  elementsDimensions,
  yPos,
  rootElementSize,
  units
) {
  const spacings = [];
  elementsDimensions.forEach((element, index, array) => {
    if (index < array.length - 1) {
      const space = array[index + 1][0] - array[index][1];
      if (space > 0) {
        const marker = getMarker("top");
        const markerHandLength = marker.children[1].width;

        marker.resize(space, frame.height + markerHandLength + 21);
        marker.x = array[index][1];
        marker.y = yPos - markerHandLength - 21;
        setMarkerSizeProps(
          rootElementSize,
          space,
          marker,
          units,
          "HORIZONTAL",
          frame,
          frame,
          "itemSpacing"
        );

        marker.name = `.spacing-marker-${index + 1}_horizontal`;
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

export { buildMarksForHorizontal };
