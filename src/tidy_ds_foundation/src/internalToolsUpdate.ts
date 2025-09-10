import buildFrames from "./buildFrames";
import { addInternalToolsContent } from "./pagesBuildFunctions";
import { INTERNAL_TOOLS_PAGE } from "../../plugin-constants/constants";

const loadFonts = async () => {
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Medium" });
  await figma.loadFontAsync({ family: "Inter", style: "Semi Bold" });
  await figma.loadFontAsync({ family: "Inter", style: "Bold" });
};

async function internalToolsCheckAndUpdate() {
  await loadFonts();
  if (
    !(
      figma.currentPage.name === "Page 1" &&
      figma.currentPage.children.length === 0 &&
      figma.root.children.length === 1
    )
  ) {
    const currentToolPage = figma.root.findChild(
      (node) => node.name === INTERNAL_TOOLS_PAGE
    );

    if (currentToolPage) {
      currentToolPage.name = "working";
      const latestToolsPage = createInternalToolsPage();
      const newTools = updateInternalToolsContent(
        currentToolPage,
        latestToolsPage
      );
      if (newTools && newTools.length > 0) {
        newTools.forEach((tool) => currentToolPage.appendChild(tool));
      }
      latestToolsPage.remove();
      currentToolPage.name = INTERNAL_TOOLS_PAGE;
    } else {
      createInternalToolsPage();
    }
  }
  return;
}

function updateInternalToolsContent(target: PageNode, source: PageNode) {
  const newTools = source.children.filter((obj2) => {
    return !target.children.some((obj1) => obj1.name === obj2.name);
  });
  return newTools;
}

export function createInternalToolsPage() {
  const latestToolsPage = figma.createPage();
  latestToolsPage.name = INTERNAL_TOOLS_PAGE;
  buildFrames([latestToolsPage]);
  addInternalToolsContent(latestToolsPage);
  return latestToolsPage;
}

export default internalToolsCheckAndUpdate;
