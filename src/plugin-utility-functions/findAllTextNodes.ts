//! find a way to filter for nodes with unique fonts
export function getAllTextNodes(...args: any) {
  const nodes = Array.from(args);
  const result: any[] = [];
  nodes.forEach((node: any) => {
    const textNodes = node.findAllWithCriteria({ types: ["TEXT"] });
    result.push(...textNodes);
  });
  return result;
}
