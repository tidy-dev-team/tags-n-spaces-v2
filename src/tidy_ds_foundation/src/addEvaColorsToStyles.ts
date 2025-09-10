//@ts-nocheck
import setColorStyle from "../../plugin-utility-functions/colorStyles";
import { setTextProps } from "../../plugin-utility-functions/micro_utils";
import { convertHexToRGB } from "../../plugin-utility-functions/convertHexToRGB";
import { convertRGBToHSL } from "../../plugin-utility-functions/convertRGBToHSL";
import splitArray from "../../plugin-utility-functions/splitArray";
import { isToolsPage } from "../../plugin-utility-functions/micro_utils";

function buildAllColorsFrame() {
  const frame = figma.createFrame();
  frame.name = "table-of-colors";
  frame.layoutMode = "VERTICAL";
  frame.counterAxisSizingMode = "AUTO";
  frame.itemSpacing = 100;
  return frame;
}

function buildColorContainer(name) {
  const frame = figma.createFrame();
  frame.name = name;
  frame.layoutMode = "VERTICAL";
  frame.counterAxisSizingMode = "AUTO";
  frame.itemSpacing = 16;
  return frame;
}
function buildColorChipsContainer(name) {
  const frame = figma.createFrame();
  frame.name = `${name}-colorChips`;
  frame.layoutMode = "HORIZONTAL";
  frame.counterAxisSizingMode = "AUTO";
  frame.itemSpacing = 16;
  return frame;
}

function createText(style: string, characters: string, styleId: string) {
  const textElement = figma.createText();
  textElement.fillStyleId = styleId;
  textElement.characters = characters;
  textElement.fontSize = 40;
  textElement.fontName = {
    family: "Inter",
    style: `${style}`,
  };
  textElement.textCase = "TITLE";
  textElement.layoutAlign = "STRETCH";
  return textElement;
}

function buildGridOfColors(data) {
  const toolsPage = isToolsPage();
  const colorChip = toolsPage?.findOne(
    (node) => node.name === ".DS_color-chip"
  );
  const dsBlack = setColorStyle("ds-admin/Black", "000000");

  const colorNames = Object.keys(data);
  const colorTable = buildAllColorsFrame();

  const slicedArray = splitArray(colorNames, 9);
  slicedArray.forEach((part) => {
    const colorName = part[0].split("-")[1];
    const title = createText("Bold", colorName, dsBlack?.id);
    const colorChipsContainer = buildColorChipsContainer(colorName);
    const colorContainer = buildColorContainer(colorName);
    colorContainer.appendChild(title);
    colorContainer.appendChild(colorChipsContainer);
    colorTable.appendChild(colorContainer);
    part.forEach((node) => {
      const chip = colorChip.createInstance();
      const colorSample = chip.findOne((node) => node.name === "colorSample");
      colorChipsContainer.appendChild(chip);
      const color = node.slice(6).replace("-", "/");
      const fullColor = node.replace("-", "/");
      const hex = data[node];
      const rgb = convertHexToRGB(hex);
      const rgbNums = rgb.slice(4, -1).split(",");
      const hsl = convertRGBToHSL(+rgbNums[0], +rgbNums[1], +rgbNums[2]);
      setTextProps(chip, "name", color);
      setTextProps(chip, "hex", hex);
      setTextProps(chip, "rgb", rgb);
      setTextProps(chip, "hsl", `hsl(${hsl})`);
      const style = setColorStyle(fullColor, hex.slice(1));
      colorSample.fillStyleId = style.id;
    });
  });
}

export default function addEvaColorsToStyles(data) {
  buildGridOfColors(data);
}
