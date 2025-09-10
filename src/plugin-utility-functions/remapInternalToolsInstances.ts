import { adoptChild } from "./adoptChild";
import { INTERNAL_TOOLS_PAGE } from "../plugin-constants/constants";

export default function remapInternalToolsInstances() {
  const internalToolsPage = figma.root.findChild(
    (node) => node.name === INTERNAL_TOOLS_PAGE
  );
  if (!internalToolsPage) return;

  const components = internalToolsPage.findAllWithCriteria({
    types: ["COMPONENT"],
  });

  const componentNames = components.map((comp) => comp.name);
}
