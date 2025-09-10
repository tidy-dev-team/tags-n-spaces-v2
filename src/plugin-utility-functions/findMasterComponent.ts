export function findMasterComponent(node: InstanceNode) {
  const immediateMaster = node.mainComponent;
  const masterParent = immediateMaster?.parent;
  const trueMaster =
    masterParent?.type === "COMPONENT_SET" ? masterParent : immediateMaster;
  return trueMaster;
}
