export function findAutolayoutFrames(node: InstanceNode) {
  const arr = [];
  if (node.layoutMode) {
    arr.push(node);
    const alNodes = node.findAll((node) => {
      return node.type === "FRAME" && node.layoutMode ? true : false;
    });
    arr.push(...alNodes);
  }
  return arr;
}
