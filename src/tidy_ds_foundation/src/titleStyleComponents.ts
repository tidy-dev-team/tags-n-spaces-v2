// @ts-nocheck
import { addNewTextProperty } from "../../plugin-utility-functions/addNewProperty";

const dsBlack = [{ type: "SOLID", color: { r: 0, g: 0, b: 0 } }];
const dsPrimaryColor = [
  {
    type: "SOLID",
    color: {
      r: 0.9882352948188782,
      g: 0.3137255012989044,
      b: 0,
    },
  },
];
const dsWhite = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];

const textSizes = {
  xs: 12,
  s: 14,
  m: 20,
  l: 32,
  xl: 48,
  xxl: 80,
};

const fonts = ["regular", "bold"];
const colors = ["dark", "primary"];

function buildStylesObjects() {
  const styleObjects = [];
  for (const key in textSizes) {
    const styleObject = {};
    styleObject.sizeName = `${key}`;
    styleObject.size = textSizes[key];
    for (const font of fonts) {
      styleObject.font = font;
      for (const color of colors) {
        styleObject.color = color;
        const styleToPush = {
          ...styleObject,
        };
        styleObjects.push(styleToPush);
      }
    }
  }
  return styleObjects;
}

function buildTextElements(arr) {
  const textStyleComponents = [];
  arr.forEach((obj) => {
    const textStyleComp = figma.createComponent();
    const textStyleCompText = figma.createText();
    textStyleComp.appendChild(textStyleCompText);
    addNewTextProperty(textStyleComp, textStyleCompText, "text", "Title");
    textStyleComponents.push(textStyleComp);
    textStyleCompText.fills = [{ type: "SOLID", color: { r: 0, g: 0, b: 0 } }];

    textStyleCompText.fontSize = obj.size;
    textStyleCompText.characters = `Title`;
    obj.font === "bold"
      ? (textStyleCompText.fontName = {
          family: "Inter",
          style: "Bold",
        })
      : (textStyleCompText.fontName = {
          family: "Inter",
          style: "Regular",
        });
    obj.color === "primary"
      ? (textStyleCompText.fills = dsPrimaryColor)
      : (textStyleCompText.fills = dsBlack);
    textStyleComp.name = `size=${obj.sizeName},font=${obj.font},color=${obj.color}`;
    textStyleComp.layoutPositioning = "AUTO";
    textStyleComp.layoutMode = "HORIZONTAL";
    textStyleComp.primaryAxisSizingMode = "AUTO";
    textStyleComp.counterAxisSizingMode = "AUTO";
  });
  return textStyleComponents;
}

function buildTitleStyleComponent(page) {
  const textStyleObjects = buildStylesObjects();

  const titles = buildTextElements(textStyleObjects);
  const titleComponentSet = figma.combineAsVariants(titles, figma.currentPage);

  titleComponentSet.name = ".DS-title";
  titleComponentSet.x = 1340;
  titleComponentSet.y = 1320;
  titleComponentSet.layoutPositioning = "AUTO";
  titleComponentSet.layoutMode = "VERTICAL";
  titleComponentSet.counterAxisAlignItems = "MIN";
  titleComponentSet.counterAxisSizingMode = "AUTO";
  titleComponentSet.fills = dsWhite;
  titleComponentSet.paddingBottom = 20;
  titleComponentSet.paddingTop = 20;
  titleComponentSet.paddingLeft = 20;
  titleComponentSet.paddingRight = 20;
  titleComponentSet.cornerRadius = 28;
  page.appendChild(titleComponentSet);
  return titleComponentSet;
}

export default buildTitleStyleComponent;
