import {
  INTERNAL_TOOLS_PAGE,
  DS_SIZE_MARKER,
  DS_SPACING_MARKER,
} from "../../plugin-constants/constants";

export function getMarker(markerPosition: string, type = "spacing") {
  const page = figma.currentPage;
  const toolsPage = figma.root.findChild(
    (node) => node.name === INTERNAL_TOOLS_PAGE
  );

  const spacingSet =
    type === "size"
      ? toolsPage?.findOne((node) => node.name === DS_SIZE_MARKER)
      : toolsPage?.findOne((node) => node.name === DS_SPACING_MARKER);
  if (spacingSet?.type === "COMPONENT_SET") {
    //@ts-ignore
    const spacing = spacingSet
      .findOne(
        //@ts-ignore
        (node: ComponentNode) => node.name === `position=${markerPosition}`
      )
      //@ts-ignore
      .createInstance();
    page.appendChild(spacing);
    return spacing;
  }
}
