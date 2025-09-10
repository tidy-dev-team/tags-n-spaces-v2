//@ts-nocheck
export function findTopLevelFrame(selectionElement: SceneNode) {
  if (selectionElement.parent.type === "PAGE") {
    return figma.currentPage;
  } else {
    const currentParent = selectionElement.parent;
    if (
      currentParent.parent.type === "PAGE" &&
      currentParent?.type === "FRAME"
    ) {
      return currentParent;
    } else {
      return findTopLevelFrame(currentParent);
    }
  }
}
