//@ts-nocheck

import { getMarkerShift, reColor } from "./tns_subFunctions";
import { getMarker } from "./getMarker";
import { setMarkerSizeProps } from "./setMarkerSizeProps";

function findPaddings(frame) {
  const elementPaddings = {};
  elementPaddings.topPadding = {};
  elementPaddings.rightPadding = {};
  elementPaddings.bottomPadding = {};
  elementPaddings.leftPadding = {};

  const frameParameters = {};
  frameParameters.paddingLeft = frame.paddingLeft;
  frameParameters.paddingRight = frame.paddingRight;
  frameParameters.paddingTop = frame.paddingTop;
  frameParameters.paddingBottom = frame.paddingBottom;
  frameParameters.width = frame.width;
  frameParameters.height = frame.height;
  frameParameters.x = frame.absoluteBoundingBox.x;
  frameParameters.y = frame.absoluteBoundingBox.y;

  if (frame.children) {
    const children = figma.group(frame.children, frame);

    elementPaddings.topPadding.y = frame.absoluteBoundingBox.y;
    elementPaddings.topPadding.size =
      frameParameters.paddingTop ||
      children.absoluteBoundingBox.y - frame.absoluteBoundingBox.y;

    elementPaddings.bottomPadding.y = frameParameters.paddingBottom
      ? frame.absoluteBoundingBox.y +
        frameParameters.height -
        frameParameters.paddingBottom
      : children.absoluteBoundingBox.y + children.absoluteBoundingBox.height;

    elementPaddings.bottomPadding.size =
      frameParameters.paddingBottom ||
      frame.absoluteBoundingBox.y +
        frameParameters.height -
        (children.absoluteBoundingBox.y + children.absoluteBoundingBox.height);

    elementPaddings.leftPadding.x = frame.absoluteBoundingBox.x;

    elementPaddings.leftPadding.size =
      frameParameters.paddingLeft ||
      children.absoluteBoundingBox.x - frame.absoluteBoundingBox.x;

    elementPaddings.rightPadding.x = frameParameters.paddingRight
      ? frame.absoluteBoundingBox.x +
        frameParameters.width -
        frameParameters.paddingRight
      : children.absoluteBoundingBox.x + children.absoluteBoundingBox.width;

    elementPaddings.rightPadding.size =
      frameParameters.paddingRight ||
      frame.absoluteBoundingBox.x +
        frameParameters.width -
        (children.absoluteBoundingBox.x + children.absoluteBoundingBox.width);
    figma.ungroup(children);
  }

  return elementPaddings;
}

function isPaddings(obj) {
  return (
    obj.topPadding.size !== 0 ||
    obj.rightPadding.size !== 0 ||
    obj.bottomPadding.size !== 0 ||
    obj.leftPadding.size !== 0
  );
}

function buildMarksForPaddings(node, sameColor, rootSize, units) {
  const elementPaddings = findPaddings(node);

  const paddingMarkers = [];

  if (isPaddings(elementPaddings)) {
    if (elementPaddings.leftPadding.size > 0.01) {
      const leftPaddingMarker = getMarker("top");
      const markerHandLength = leftPaddingMarker.children[1].width;
      leftPaddingMarker.x = elementPaddings.leftPadding.x;
      leftPaddingMarker.y = node.absoluteBoundingBox.y - markerHandLength - 21;
      leftPaddingMarker.resize(
        elementPaddings.leftPadding.size,
        node.height + markerHandLength + 21
      );
      setMarkerSizeProps(
        rootSize,
        elementPaddings.leftPadding.size,
        leftPaddingMarker,
        units,
        "HORIZONTAL",
        node,
        node,
        "paddingLeft"
      );

      leftPaddingMarker.name = ".padding-marker_left";
      paddingMarkers.push(leftPaddingMarker);
    }

    if (elementPaddings.rightPadding.size > 0.01) {
      const rightPaddingMarker = getMarker("top");
      const markerHandLength = rightPaddingMarker.children[1].width;
      rightPaddingMarker.x = elementPaddings.rightPadding.x;
      rightPaddingMarker.y = node.absoluteBoundingBox.y - markerHandLength - 21;
      rightPaddingMarker.resize(
        elementPaddings.rightPadding.size,
        node.height + markerHandLength + 21
      );
      setMarkerSizeProps(
        rootSize,
        elementPaddings.rightPadding.size,
        rightPaddingMarker,
        units,
        "HORIZONTAL",
        node,
        node,
        "paddingRight"
      );
      rightPaddingMarker.name = ".padding-marker_right";
      paddingMarkers.push(rightPaddingMarker);
    }

    if (elementPaddings.topPadding.size > 0.01) {
      const topPaddingMarker = getMarker("right");
      topPaddingMarker.y = elementPaddings.topPadding.y;
      topPaddingMarker.x = node.absoluteBoundingBox.x;

      setMarkerSizeProps(
        rootSize,
        elementPaddings.topPadding.size,
        topPaddingMarker,
        units,
        "VERTICAL",
        node,
        node,
        "paddingTop"
      );

      const shift = getMarkerShift(topPaddingMarker);
      topPaddingMarker.resize(
        node.width + shift,
        elementPaddings.topPadding.size
      );
      topPaddingMarker.name = ".padding-marker_top";
      paddingMarkers.push(topPaddingMarker);
    }

    if (elementPaddings.bottomPadding.size > 0.01) {
      const bottomPaddingMarker = getMarker("right");
      bottomPaddingMarker.y = elementPaddings.bottomPadding.y;
      bottomPaddingMarker.x = node.absoluteBoundingBox.x;
      setMarkerSizeProps(
        rootSize,
        elementPaddings.bottomPadding.size,
        bottomPaddingMarker,
        units,
        "VERTICAL",
        node,
        node,
        "paddingBottom"
      );
      const shift = getMarkerShift(bottomPaddingMarker);
      bottomPaddingMarker.resize(
        node.width + shift,
        elementPaddings.bottomPadding.size
      );
      bottomPaddingMarker.name = ".padding-marker_bottom";
      paddingMarkers.push(bottomPaddingMarker);
    }
  }
  return paddingMarkers;
}

export default buildMarksForPaddings;
