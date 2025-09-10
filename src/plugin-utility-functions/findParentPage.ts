export function findMasterPage(node: any): PageNode | null {
  if (node.type === "PAGE") {
    return node;
  } else {
    if (node.parent) {
      const newNode = node.parent;
      return findMasterPage(newNode);
    } else {
      return null;
    }
  }
}

export function findDocFrame(node: InstanceNode) {
  const master = node.mainComponent;
  if (master) {
    const masterPage = findMasterPage(master);
    if (masterPage) {
      const docFrame = masterPage.children.find((node) =>
        /(\.)?documentation/i.test(node.name)
      );
      return docFrame;
    } else {
      return null;
    }
  }
}
