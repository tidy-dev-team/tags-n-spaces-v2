import { setMarkerProps } from "./tns_subFunctions";
import { setTextProps } from "../../plugin-utility-functions/micro_utils";
import {
  findBoundVariable,
  findClosestVariable,
} from "../../utils/variable-utils";

type direction = "VERTICAL" | "HORIZONTAL";

export function setMarkerSizeProps(
  rootSize: number,
  markerSize: number,
  marker: InstanceNode,
  units: string,
  direction: direction,
  frame: SceneNode,
  node?: SceneNode,
  property?: string
) {
  if (units === "rem") {
    const remSize = Math.round((+markerSize / rootSize) * 1000) / 1000;
    setTextProps(marker, "text", `${remSize}rem`);
  } else if (units === "percent") {
    if (direction === "VERTICAL") {
      console.log("markerSize, frame.height :>> ", markerSize, frame.height);
      const percentSize = Math.ceil((+markerSize / frame.height) * 100);
      setTextProps(marker, "text", `${percentSize}%`);
    }
    if (direction === "HORIZONTAL") {
      console.log("markerSize, frame.width :>> ", markerSize, frame.width);
      const percentSize = Math.ceil((+markerSize / frame.width) * 100);
      setTextProps(marker, "text", `${percentSize}%`);
    }
  } else if (units === "var") {
    let variableMatch = null;

    // First, try to find a bound variable if node and property are provided
    if (node && property) {
      variableMatch = findBoundVariable(node, property);
    }

    // If no bound variable found, try to find closest variable by value
    if (!variableMatch) {
      variableMatch = findClosestVariable(markerSize);
    }

    if (variableMatch) {
      setTextProps(marker, "text", variableMatch);
    } else {
      // Fallback to pixel value if no variable found
      setTextProps(marker, "text", `${markerSize}px`);
    }
  } else {
    // Default to pixels (including when units === "px")
    setTextProps(marker, "text", `${markerSize}px`);
  }
  // if (direction === "VERTICAL") {
  //   console.log("rootSize :>> ", rootSize);
  //   console.log("markerSize :>> ", markerSize);
  //   console.log("marker :>> ", marker);
  //   console.log("units :>> ", units);
  //   console.log("direction :>> ", direction);
  //   console.log("frame :>> ", frame);
  // }
}
