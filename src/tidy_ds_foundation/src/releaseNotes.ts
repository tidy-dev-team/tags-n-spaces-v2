//@ts-nocheck
import { dsGray200, dsGray900 } from "../../plugin-constants/color-styles";

function createReleaseNotes(page, row) {
  const releaseNotes = figma.createComponent();
  // releaseNotes.resize(1680, 320);
  releaseNotes.name = ".DS-release-notes";
  releaseNotes.layoutPositioning = "AUTO";
  releaseNotes.layoutMode = "VERTICAL";
  releaseNotes.primaryAxisSizingMode = "AUTO";
  releaseNotes.layoutGrow = 1;
  releaseNotes.x = 200;
  releaseNotes.y = 540;
  releaseNotes.clipsContent = true;
  const docFrame = page.findChild((frame) => frame.name === "Documentation");

  const titleRow = row.createInstance();
  titleRow.layoutAlign = "STRETCH";
  titleRow.name = "row-title";
  titleRow.strokeStyleId = dsGray200.id;
  const titleRowTexts = titleRow.findAllWithCriteria({ types: ["TEXT"] });
  titleRowTexts.forEach((text) => {
    text.fontName = {
      family: "Inter",
      style: "Bold",
    };
  });

  titleRowTexts.forEach((node) => (node.fillStyleId = dsGray900.id));

  releaseNotes.appendChild(titleRow);

  docFrame.appendChild(releaseNotes);

  return releaseNotes;
}

export default createReleaseNotes;
