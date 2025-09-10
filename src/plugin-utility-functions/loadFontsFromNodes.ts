//@ts-nocheck
function getTextStyles(nodes: SceneNode[]) {
  const textStyles: object[] = [];
  const fontFamilies: string[] = [];
  const fontStyles: string[] = [];
  nodes.forEach((node) => {
    if (node.type === "TEXT") {
      if (
        !fontFamilies.includes(node.fontName.family) ||
        !fontStyles.includes(node.fontName.style)
      ) {
        textStyles.push({
          family: `${node.fontName.family}`,
          style: `${node.fontName.style}`,
        });
        fontFamilies.push(node.fontName.family);
        fontStyles.push(node.fontName.style);
      }
    }
  });
  return textStyles;
}

export const loadFontsFromNodes = async (nodes: SceneNode[]) => {
  const textStyles = getTextStyles(nodes);
  for (const style of textStyles) {
    await figma.loadFontAsync(style);
  }
};
