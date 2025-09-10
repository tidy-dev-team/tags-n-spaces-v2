export function getNodeFingerpringData(node: InstanceNode) {
  const result = [
    node.name,
    node.width,
    node.height,
    node.backgroundStyleId,
    node.blendMode,
    node.bottomLeftRadius,
    node.bottomRightRadius,
    node.effectStyleId,
    `${JSON.stringify(node.effects)}`,
    node.fillStyleId,
    `${JSON.stringify(node.fills)}`,
    node.gridStyleId,
    node.itemSpacing,
    node.opacity,
    node.paddingBottom,
    node.paddingLeft,
    node.paddingRight,
    node.paddingTop,
    node.strokeAlign,
    node.strokeBottomWeight,
    node.strokeLeftWeight,
    node.strokeRightWeight,
    node.strokeStyleId,
    node.strokeTopWeight,
    `${JSON.stringify(node.strokes)}`,
    node.topLeftRadius,
    node.topRightRadius,
  ];

  return removeFalsyValues(result);
}

function removeFalsyValues(arr: any[]): any[] {
  return arr.filter(Boolean);
}
