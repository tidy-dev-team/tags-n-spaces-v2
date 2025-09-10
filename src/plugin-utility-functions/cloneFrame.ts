//@ts-nocheck
//^ 6.clone frame (append to page)
export function cloneFrame(frame) {
  let newFrame = frame.clone();
  if (frame.type === "INSTANCE") {
    newFrame = newFrame.detachInstance();
  }
  const parent = figma.currentPage;
  parent.appendChild(newFrame);
  newFrame.x = frame.absoluteBoundingBox.x;
  newFrame.y = frame.absoluteBoundingBox.y;

  return newFrame;
}
