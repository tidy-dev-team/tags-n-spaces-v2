//@ts-nocheck

import { cloneFrame } from "../../plugin-utility-functions/cloneFrame";
import { researchNodes } from "./getElementsSizes";
import { buildMarksForHorizontal } from "./buldMarksForHorizontal";
import { buildMarksForVertical } from "./buildMarksForVertical";
import buildMarksForPaddings from "./buildMarksForPaddings";
import getFrameMeasurements from "./getFrameMeasurements";

const elementsCoordinatesAndDimensionsX = [];
const elementsCoordinatesAndDimensionsY = [];

function buildSpacingMarks(frame, selectedCheckboxes) {
  try {
    const spacingMarkers = [];
    const workingFrame = cloneFrame(frame);
    workingFrame.effects = [];
    elementsCoordinatesAndDimensionsX.length = 0;
    elementsCoordinatesAndDimensionsY.length = 0;
    researchNodes(
      workingFrame,
      elementsCoordinatesAndDimensionsX,
      elementsCoordinatesAndDimensionsY,
      selectedCheckboxes.isShallow
    );

    if (selectedCheckboxes.paddings) {
      const paddingMarkers = buildMarksForPaddings(
        workingFrame,
        selectedCheckboxes.sameSpacingsColor,
        selectedCheckboxes.rootElementSize,
        selectedCheckboxes.units
      );
      spacingMarkers.push(...paddingMarkers);
    }

    if (selectedCheckboxes.itemspacings) {
      if (workingFrame.layoutMode === "VERTICAL") {
        const verticalMarkers = buildMarksForVertical(
          workingFrame,
          elementsCoordinatesAndDimensionsY,
          workingFrame.absoluteBoundingBox.x,
          selectedCheckboxes.rootElementSize,
          selectedCheckboxes.units
        );
        spacingMarkers.push(...verticalMarkers);
      } else {
        const horizontalMarkers = buildMarksForHorizontal(
          workingFrame,
          elementsCoordinatesAndDimensionsX,
          workingFrame.absoluteBoundingBox.y,
          selectedCheckboxes.rootElementSize,
          selectedCheckboxes.units
        );

        //! This is a hack to make the horizontal markers to be aligned to the top of the frame
        // horizontalMarkers.forEach((marker) => {
        //   marker.y = frame.y;
        // });
        spacingMarkers.push(...horizontalMarkers);
      }
    }

    if (selectedCheckboxes.size) {
      const sizeMarkers = getFrameMeasurements(
        workingFrame,
        selectedCheckboxes.rootElementSize,
        selectedCheckboxes.units
      );
      spacingMarkers.push(...sizeMarkers);
    }

    workingFrame.remove();
    return spacingMarkers;
  } catch (err) {
    console.log(err);
  }
}

export default buildSpacingMarks;
