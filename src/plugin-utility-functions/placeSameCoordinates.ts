export function placeSameCoordinates(
  elements: SceneNode[],
  targetFrame: FrameNode | PageNode
) {
  if (targetFrame.type === "PAGE") {
    for (const element of elements) {
      const prevX = element.absoluteTransform[0][2];
      const prevY = element.absoluteTransform[1][2];
      targetFrame.appendChild(element);
      element.x = prevX;
      element.y = prevY;
    }
  } else if (targetFrame.absoluteBoundingBox) {
    const frameX = targetFrame.absoluteBoundingBox.x;
    const frameY = targetFrame.absoluteBoundingBox.y;

    for (const element of elements) {
      const startingX = element.x;
      const startingY = element.y;

      targetFrame.appendChild(element);
      element.x = startingX - frameX;
      element.y = startingY - frameY;
    }
  }
}
