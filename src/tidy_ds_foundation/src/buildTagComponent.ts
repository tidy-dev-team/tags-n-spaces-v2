//@ts-nocheck
import setColorStyle from "../../plugin-utility-functions/colorStyles";
import { INTERNAL_TOOLS_PAGE } from "../../plugin-constants/constants";
import { dsGray900 } from "../../plugin-constants/color-styles";
import { buildTag } from "./buildTag";

export const dsWhite = setColorStyle("ds-admin/White", "FFFFFF");
// const dsBlue = setColorStyle("ds-admin/Blue", "00A7E1");
export const dsBlueGray = setColorStyle("ds-admin/BlueGray", "617C9F");

export function addText(letterText) {
  const letter = figma.createText();
  letter.fills = [
    {
      type: "SOLID",
      visible: true,
      opacity: 1,
      blendMode: "NORMAL",
      color: {
        r: 1,
        g: 1,
        b: 1,
      },
    },
  ];
  letter.fontSize = 14;
  letter.fontName = {
    family: "Inter",
    style: "Semi Bold",
  };
  letter.textCase = "UPPER";
  letter.characters = letterText;
  letter.textAlignHorizontal = "CENTER";
  letter.textAlignVertical = "CENTER";
  letter.lineHeight = {
    unit: "PERCENT",
    value: 2.9999999329447746,
  };
  return letter;
}

export function createEllipse(textNode) {
  const ellipse = figma.createFrame();
  ellipse.bottomLeftRadius = 50;
  ellipse.bottomRightRadius = 50;
  ellipse.topRightRadius = 50;
  ellipse.topLeftRadius = 50;
  ellipse.fillStyleId = dsGray900.id;
  ellipse.appendChild(textNode);
  ellipse.layoutPositioning = "AUTO";
  ellipse.layoutMode = "VERTICAL";
  ellipse.resize(24, 24);
  ellipse.primaryAxisAlignItems = "CENTER";
  ellipse.counterAxisAlignItems = "CENTER";
  ellipse.name = "index";
  return ellipse;
}

function buildLine() {
  const line = figma.createVector();
  line.strokes = [
    {
      type: "SOLID",
      visible: true,
      opacity: 1,
      blendMode: "NORMAL",
      color: {
        r: 0.9833333492279053,
        g: 0.012291669845581055,
        b: 0.012291669845581055,
      },
    },
  ];
  line.strokeAlign = "CENTER";
  line.strokeCap = "ROUND";
  line.strokeJoin = "MITER";
  line.strokeMiterLimit = 4;
  line.dashPattern = [1, 2];
  line.strokeWeight = 1;
  line.vectorNetwork = {
    regions: [],
    segments: [
      {
        start: 0,
        end: 1,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
    ],
    vertices: [
      {
        x: 40,
        y: 0,
        strokeCap: "ROUND",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 0,
        y: 4.664075386320289e-13,
        strokeCap: "ROUND",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
    ],
  };
  return line;
}

export function createLineBox() {
  const rect = buildLine();
  rect.resize(40, rect.height);
  const lineBox = figma.createFrame();
  // lineBox.appendChild(line);
  lineBox.appendChild(rect);
  lineBox.layoutPositioning = "AUTO";
  lineBox.layoutMode = "VERTICAL";
  lineBox.counterAxisAlignItems = "CENTER";
  lineBox.counterAxisSizingMode = "FIXED";
  lineBox.resize(24, 82);
  lineBox.layoutGrow = 1;
  lineBox.fills = [];
  rect.rotation = 90;
  rect.layoutGrow = 1;
  rect.strokeStyleId = dsGray900.id;
  return lineBox;
}

export function buildLabelText(label) {
  const labelText = figma.createText();
  labelText.fillStyleId = dsGray900.id;
  labelText.fontSize = 14;
  labelText.fontName = {
    family: "Inter",
    style: "Medium",
  };
  labelText.characters = label;
  return labelText;
}

export default function buildAllTags() {
  const toolsPage = figma.root.findChild(
    (node) => node.name === INTERNAL_TOOLS_PAGE
  );

  const tagBottomLine = buildTag("A", "bottom");
  tagBottomLine.name = "type=bottom line";
  const tagTopLine = buildTag("B", "top");
  tagTopLine.name = "type=top line";
  const tagLeftLine = buildTag("C", "left");
  tagLeftLine.name = "type=left line";
  const tagRightLine = buildTag("D", "right");
  tagRightLine.name = "type=right line";
  const tagIndex = buildTag("E", "index");
  tagIndex.name = "type=index only";
  const tagText = buildTag("F", "text", "Text");
  tagText.name = "type=text";
  const tagImportant = buildTag("!", "important", "Text");
  tagImportant.name = "type=important";
  const tagInfo = buildTag("»", "info", "Text");
  tagInfo.name = "type=info";
  const tagSize = buildTag("", "size", "Text", false);
  tagSize.name = "type=size";
  const tagCornerRadius = buildTag("", "cornerRadius", "Text", false);
  tagCornerRadius.name = "type=cornerRadius";

  const tags = [
    tagTopLine,
    tagRightLine,
    tagBottomLine,
    tagLeftLine,
    tagIndex,
    tagText,
    tagImportant,
    tagInfo,
    tagSize,
    tagCornerRadius,
  ];
  tags.forEach((node) => toolsPage?.appendChild(node));

  const tagComponentSet = figma.combineAsVariants(tags, toolsPage);
  tagComponentSet.name = ".DS anatomy tags";
  tagComponentSet.x = 450;
  tagComponentSet.y = 1500;
  tagComponentSet.layoutPositioning = "AUTO";
  tagComponentSet.layoutMode = "VERTICAL";
  tagComponentSet.itemSpacing = 20;
  tagComponentSet.fills = [
    {
      type: "SOLID",
      visible: true,
      opacity: 1,
      blendMode: "NORMAL",
      color: {
        r: 1,
        g: 1,
        b: 1,
      },
      boundVariables: {},
    },
  ];
  tagComponentSet.paddingBottom = 20;
  tagComponentSet.paddingTop = 20;
  tagComponentSet.paddingLeft = 20;
  tagComponentSet.paddingRight = 20;
  tagComponentSet.cornerRadius = 28;
  tagComponentSet.resize(372, tagComponentSet.height);

  return tagComponentSet;
}
