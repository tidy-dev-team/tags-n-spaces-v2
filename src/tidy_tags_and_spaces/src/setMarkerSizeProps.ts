import { setMarkerProps } from "./tns_subFunctions";
import { setTextProps } from "../../plugin-utility-functions/micro_utils";

type direction = "VERTICAL" | "HORIZONTAL";

export function setMarkerSizeProps(
  rootSize: number,
  markerSize: number,
  marker: InstanceNode,
  units: string,
  direction: direction,
  frame: SceneNode
) {
  if (units === "rem") {
    const remSize = Math.round((+markerSize / rootSize) * 1000) / 1000;
    setTextProps(marker, "text", `${remSize}rem`);
  }
  if (units === "percent") {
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
  }
  if (units === "px") {
    setTextProps(marker, "text", markerSize);
    // setMarkerProps(marker, markerSize);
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
