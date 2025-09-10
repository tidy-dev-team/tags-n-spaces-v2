export function findNestingLevel(
  node: SceneNode,
  topNode: SceneNode,
  level = 0
): number {
  if (node.parent === topNode) {
    return level;
  } else {
    level += 1;
    // @ts-ignore
    return findNestingLevel(node.parent, topNode, level);
  }
}
