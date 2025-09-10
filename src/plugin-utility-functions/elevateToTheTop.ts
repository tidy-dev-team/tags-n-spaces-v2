//^ 9.elevate element to the top level

export function elevateToTheTop(node: SceneNode, page: PageNode) {
  const absX = node.absoluteTransform[0][2];
  const absY = node.absoluteTransform[1][2];

  page.appendChild(node);
  node.x = absX;
  node.y = absY;
  // return node;
}
