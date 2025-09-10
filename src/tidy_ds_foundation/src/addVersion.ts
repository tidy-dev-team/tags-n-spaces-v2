// @ts-nocheck
import setColorStyle from "../../plugin-utility-functions/colorStyles.ts";
import { getDate } from "../../plugin-utility-functions/getCurrentDate";
import { INTERNAL_TOOLS_VERSION } from "../../plugin-constants/constants.js";
const dsWhite = setColorStyle("ds-admin/White", "FFFFFF");

const currentDate = getDate();

function createVersionText() {
  const version = figma.createText();
  version.name = "tools-version";
  version.fillStyleId = dsWhite.id;
  version.characters = `Internal tools page. Version ${INTERNAL_TOOLS_VERSION} - ${currentDate}`;
  version.fontSize = 20;
  version.fontName = {
    family: "Inter",
    style: "Bold",
  };
  version.x = 200;
  version.y = 2900;
  return version;
}

export default createVersionText;
