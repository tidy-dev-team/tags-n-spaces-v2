//@ts-nocheck
import { buildPages } from "../../tidy_tags_and_spaces/src/tns_subFunctions";
import { createDoAndDontComponent } from "./createDoComponent";
import { ds_pages } from "./pageLists";
import { INTERNAL_TOOLS_PAGE } from "../../plugin-constants/constants";
import { isToolsPage } from "../../plugin-utility-functions/micro_utils";
import { removeFramesFromFoundation } from "./removeFramesFromFoundation";
import addAnatomySizeToTools from "./createNewSizeMarker";
import addAnatomySpacingsToTools from "./createNewSpacingMarker";
import addWarningText from "./addWarningText";
import buildColorChip from "./buildColorChip";
import buildFrames from "./buildFrames";
import buildStatusComponents from "./statusComponent";
import buildTagComponent from "./buildTagComponent";
import buildTitleStyleComponent from "./titleStyleComponents";
import createDividerElements from "./buildDivider";
import createReleaseNotes from "./releaseNotes";
import createVersionText from "./addVersion";
import placeNoteRow from "./releaseNotesRow";
import createVariantPlaceholder from "./buildVariantPlaceholder";
import createExternalLinkComp from "./buildExternalLinkComp";
import { elevateToTheTop } from "../../plugin-utility-functions/elevateToTheTop";

const loadFonts = async () => {
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Medium" });
  await figma.loadFontAsync({ family: "Inter", style: "Semi Bold" });
  await figma.loadFontAsync({ family: "Inter", style: "Bold" });
};

const warning =
  "don't change components names, properties names or values names on this page!!!!!";

function addWarning(page: PageNode) {
  const warningText = addWarningText(warning.toUpperCase());
  const versionText = createVersionText();
  page.appendChild(warningText);
  page.appendChild(versionText);
  warningText.locked = true;
  versionText.locked = true;
}

export function addInternalToolsContent(page: PageNode) {
  const status = buildStatusComponents();
  buildTagComponent();
  addAnatomySizeToTools();
  addAnatomySpacingsToTools();
  buildColorChip(page);
  buildTitleStyleComponent(page);
  createDividerElements(page);
  addWarning(page);
  createExternalLinkComp(page);
  const dosAndDonts = createDoAndDontComponent(page);
  const noteRowComponent = placeNoteRow();
  const releaseNotes = createReleaseNotes(page, noteRowComponent);
  const variantPlaceholder = createVariantPlaceholder();
  const result = [
    releaseNotes,
    noteRowComponent,
    status,
    dosAndDonts,
    variantPlaceholder,
  ];
  result.forEach((element) => elevateToTheTop(element, page));
  return result;
}

function handleAddAll() {
  loadFonts()
    .then(() => {
      const pages = buildPages(ds_pages);
      buildFrames(pages);
      removeFramesFromFoundation(pages);
      const internalToolsPage = isToolsPage();
      addInternalToolsContent(internalToolsPage);
    })
    .finally(() => figma.closePlugin());
}

function handleAddTools() {
  loadFonts()
    .then(() => {
      const internalToolsPage = figma.createPage();
      internalToolsPage.name = INTERNAL_TOOLS_PAGE;
      buildFrames([internalToolsPage]);
      addInternalToolsContent(internalToolsPage);
    })
    .finally(() => figma.closePlugin());
}

function updateToolsPage(target: PageNode, source: PageNode) {
  const toolsPageChildrenNames: string[] = [];
  const oldComponents = target
    .findAllWithCriteria({
      types: ["COMPONENT", "COMPONENT_SET"],
    })
    .filter((node) => node.parent?.type !== "COMPONENT_SET");
  oldComponents.forEach((node) => toolsPageChildrenNames.push(node.name));
  const newComponents = source
    .findAllWithCriteria({
      types: ["COMPONENT", "COMPONENT_SET"],
    })
    .filter((node) => node.parent?.type !== "COMPONENT_SET");
  const result = newComponents.filter(
    (obj2) => !oldComponents.some((obj1) => obj1.name === obj2.name)
  );
  result.forEach((node) => {
    target.appendChild(node);
  });

  source.remove();
  target.name = INTERNAL_TOOLS_PAGE;
}

function handleToolsUpdate() {
  loadFonts()
    .then(() => {
      const currentToolPage = figma.root.findChild(
        (node) => node.name === INTERNAL_TOOLS_PAGE
      );
      if (currentToolPage) {
        const versionText: TextNode = currentToolPage?.findOne(
          (node) => node.name === "tools-version" || node.name === "version"
        );
        versionText.remove();
        currentToolPage.name = "working";

        const latestToolsPage = figma.createPage();
        latestToolsPage.name = INTERNAL_TOOLS_PAGE;

        buildFrames([latestToolsPage]);
        addInternalToolsContent(latestToolsPage);

        updateToolsPage(currentToolPage, latestToolsPage);
      }
    })
    .finally(() => figma.closePlugin());
}

export { handleAddAll, handleAddTools, handleToolsUpdate };
