// Documentation block building utilities

export function makeLabelTextFlow(node: InstanceNode): void {
  // Find text nodes within the instance and set their text flow properties
  const textNodes = node.findAll(
    (child) => child.type === "TEXT"
  ) as TextNode[];

  textNodes.forEach((textNode) => {
    // Set text auto-resize to width and height for better flow
    textNode.textAutoResize = "WIDTH_AND_HEIGHT";

    // Ensure text alignment is left-aligned for documentation
    if (textNode.textAlignHorizontal) {
      textNode.textAlignHorizontal = "LEFT";
    }
  });

  // Adjust the instance's layout if it has auto-layout
  if (node.layoutMode !== "NONE") {
    // Ensure proper spacing and alignment for documentation blocks
    node.primaryAxisAlignItems = "MIN";
    node.counterAxisAlignItems = "MIN";
  }
}
