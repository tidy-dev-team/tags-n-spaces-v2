//@ts-nocheck
import { addNewTextProperty } from "../../plugin-utility-functions/addNewProperty";
import { INTERNAL_TOOLS_PAGE } from "../../plugin-constants/constants";

function createChipComponent() {
  const chip = figma.createComponent();
  chip.resize(180, 230);
  chip.name = ".DS_color-chip";
  chip.layoutMode = "VERTICAL";
  chip.itemSpacing = 8;
  chip.clipsContent = false;
  chip.fills = [];
  return chip;
}

function createColorRect() {
  const rect = figma.createRectangle();
  rect.resize(180, 90);
  rect.fills = [
    {
      type: "SOLID",
      color: {
        r: 0.9882352948188782,
        g: 0.3137255012989044,
        b: 0,
      },
    },
  ];
  rect.cornerRadius = 12;
  rect.name = "colorSample";
  rect.effects = [
    {
      type: "DROP_SHADOW",
      color: {
        r: 0.0470588244497776,
        g: 0.18431372940540314,
        b: 0.3686274588108063,
        a: 0.4000000059604645,
      },
      offset: {
        x: 1,
        y: 1,
      },
      radius: 4,
      spread: 0,
      visible: true,
      blendMode: "NORMAL",
      showShadowBehindNode: false,
    },
  ];
  return rect;
}

function createText(style: string, characters: string) {
  const textElement = figma.createText();
  textElement.fills = [{ type: "SOLID", color: { r: 0, g: 0, b: 0 } }];
  textElement.characters = characters;
  textElement.fontSize = 16;
  textElement.fontName = {
    family: "Inter",
    style: `${style}`,
  };
  textElement.layoutAlign = "STRETCH";
  return textElement;
}

export default async function buildColorChip(page) {
  const toolsPage = figma.root.findChild(
    (node) => node.name === INTERNAL_TOOLS_PAGE
  );
  const colorChipComponent = toolsPage?.findOne(
    (node) => node.name === ".DS_color-chip"
  );
  if (!colorChipComponent) {
    const colorChip = createChipComponent();
    const rect = createColorRect();
    const colorNameText = createText("Bold", "Color Name");
    const colorHexText = createText("Regular", "HEX Value");
    const colorRgbText = createText("Regular", "RGB Value");
    const colorHslText = createText("Regular", "HSL Value");

    const children = [
      rect,
      colorNameText,
      colorHexText,
      colorRgbText,
      colorHslText,
    ];

    children.forEach((node) => {
      colorChip.appendChild(node);
    });
    addNewTextProperty(colorChip, colorNameText, "name", "colorNameText");
    addNewTextProperty(colorChip, colorHexText, "hex", "colorHexText");
    addNewTextProperty(colorChip, colorRgbText, "rgb", "colorRgbText");
    addNewTextProperty(colorChip, colorHslText, "hsl", "colorHslText");
    page.appendChild(colorChip);

    colorChip.x = 200;
    colorChip.y = 1990;

    return colorChip;
  }
  return colorChipComponent;
}
