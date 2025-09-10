import { getNodeFingerpringData } from "./getNodeFingerpringData";

export function getFingerprint(node: any) {
  const stack = [node];
  const fingerprints = [];

  while (stack.length > 0) {
    const currentNode = stack.pop();
    const fingerprint = getNodeFingerpringData(currentNode);
    fingerprints.push(fingerprint);

    if (currentNode.children) {
      for (let i = currentNode.children.length - 1; i >= 0; i--) {
        if (currentNode.children[i].visible) {
          stack.push(currentNode.children[i]);
        }
      }
    }
  }

  return fingerprints;
}
