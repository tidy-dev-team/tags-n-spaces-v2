//@ts-nocheck
import { emit, showUI, on } from "@create-figma-plugin/utilities";
import buildTags from "./src/buildTags";
import buildSpacingMarks from "./src/buildSpacingMarks";
import { checkSelection } from "../plugin-utility-functions/micro_utils";
import { isToolsPage } from "../plugin-utility-functions/micro_utils";
import { ACCEPTED_TYPES } from "../plugin-constants/constants";
import { loadFontsFromNodes } from "../plugin-utility-functions/loadFontsFromNodes";
import { placeSameCoordinates } from "../plugin-utility-functions/placeSameCoordinates";
import { getAllTextNodes } from "../plugin-utility-functions/findAllTextNodes";
import { findTopLevelFrame } from "./src/findTopLevelFrame";
import internalToolsCheckAndUpdate from "../tidy_ds_foundation/src/internalToolsUpdate";

export default function () {
  on("INPUT_TAGS", async function (data) {
    await internalToolsCheckAndUpdate();
    const { frames, toolsTextNodes } = onStart();

    const textNodes = [];
    const topParent = findTopLevelFrame(frames[0]);

    frames.forEach((node) => {
      const foundTexts = node.findAllWithCriteria({ types: ["TEXT"] });
      textNodes.push(...foundTexts);
    });
    loadFontsFromNodes([...toolsTextNodes, ...textNodes])
      .then(() => {
        frames.forEach((frame) => {
          const tags = buildTags(
            frame,
            data.index,
            data.tagDirection,
            data.instances,
            data.textElements,
            data.maxWidth,
            data.indexingScheme
          );
          placeSameCoordinates(tags, topParent);
          figma.clientStorage.setAsync("params", data);
        });
      })
      .catch((error) => console.log("error :>> ", error));
  });
  on("INPUT_SPACINGS", async function (data) {
    const { frames, toolsTextNodes } = onStart();

    loadFontsFromNodes(toolsTextNodes)
      .then(() => {
        frames.forEach((frame) => {
          const spacingMarks = buildSpacingMarks(frame, data);
          placeSameCoordinates(spacingMarks, frame.parent);
          figma.clientStorage.setAsync("params", data);
        });
      })
      .catch((error) => console.log("error :>> ", error));
  });

  showUI({ height: 472, width: 350 });
  figma.clientStorage.getAsync("params").then((params) => {
    emit("LOAD_DATA", params);
  });
}

function onStart() {
  const toolsPage = isToolsPage();
  const toolsTextNodes = getAllTextNodes(toolsPage);
  checkSelection(figma.currentPage.selection, ACCEPTED_TYPES);
  const frames = figma.currentPage.selection;
  return { frames, toolsTextNodes };
}
