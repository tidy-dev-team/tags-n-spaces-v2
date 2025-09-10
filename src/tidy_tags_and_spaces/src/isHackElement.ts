//@ts-nocheck
export function isHackElement(element: SceneNode) {
  // console.log("element :>> ", element.name);
  // console.log("fills", element.fills ? element.fills?.length === 0 : true);
  // console.log(
  //   "strokes",
  //   element.strokes ? element.strokes?.length === 0 : true
  // );
  // console.log("height", element.height < 0.01 || element.width < 0.01);
  if (
    (element.fills ? element.fills?.length === 0 : true) &&
    (element.strokes ? element.strokes?.length === 0 : true) &&
    (element.height < 0.01 || element.width < 0.01)
  ) {
    return true;
  } else if (
    element.name.toLowerCase().includes("min") &&
    element.name.toLowerCase().includes("size")
  ) {
    return true;
  }
  return false;
}
