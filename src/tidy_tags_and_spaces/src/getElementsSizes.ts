//@ts-nocheck

function researchNodes(frame, arrX, arrY, isShallow?) {
  if (frame && frame.children) {
    frame.children.forEach((node) => {
      if (node.visible === true) {
        if (
          !node.children ||
          node.children.length === 0 ||
          node.type === "INSTANCE" ||
          node.layoutMode !== frame.layoutMode ||
          (isShallow && node.type === "FRAME")
        ) {
          getCoordinates(node, arrX, arrY);
        } else {
          researchNodes(node, arrX, arrY);
        }
      }
    });
  }
}

export { researchNodes };

function getCoordinates(node: any, arrX: any, arrY: any) {
  if (
    node.absoluteBoundingBox &&
    node.absoluteBoundingBox.width > 0.01 &&
    node.absoluteBoundingBox.height > 0.01
  ) {
    arrX.push([
      node.absoluteBoundingBox.x,
      node.absoluteBoundingBox.x + node.absoluteBoundingBox.width,
      node.absoluteBoundingBox.width,
    ]);
    arrY.push([
      node.absoluteBoundingBox.y,
      node.absoluteBoundingBox.y + node.absoluteBoundingBox.height,
      node.absoluteBoundingBox.height,
    ]);
  }
}
