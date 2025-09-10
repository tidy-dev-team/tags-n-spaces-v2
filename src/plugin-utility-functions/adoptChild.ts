export function adoptChild(child: InstanceNode, parent: ComponentNode) {
  const childWidth = child.width;
  const childHeight = child.height;
  const childX = child.x;
  const childY = child.y;
  child.mainComponent = parent;
  child.resize(childWidth, childHeight);
  child.x = childX;
  child.y = childY;
}
