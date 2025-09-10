export function getElementSizes(
  element: InstanceNode | ComponentNode
): string[] | null {
  let propName = "";
  let props: any = {};
  if (
    element.type === "COMPONENT" &&
    element.parent &&
    element.parent.type === "COMPONENT_SET"
  ) {
    props = element.parent.componentPropertyDefinitions;
    if ("size" in props) {
      propName = "size";
    } else if ("Size" in props) {
      propName = "Size";
    }
  } else if (element.type === "INSTANCE") {
    if (!element.mainComponent) return null;
    const compSet = element.mainComponent.parent;
    if (!(compSet && compSet.type === "COMPONENT_SET")) return null;
    props = compSet.componentPropertyDefinitions;
    if ("size" in props) {
      propName = "size";
    } else if ("Size" in props) {
      propName = "Size";
    }
  }
  if (!propName) return null;
  if (!props[propName].variantOptions) return null;
  return props[propName].variantOptions;
}
