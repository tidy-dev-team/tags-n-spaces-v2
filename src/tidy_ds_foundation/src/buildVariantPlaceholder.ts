import { buildAutoLayoutComponent } from "../../plugin-utility-functions/buildAutoLayoutComponent";
import { dsPink500, dsWhite } from "../../plugin-constants/color-styles";
import { isToolsPage } from "../../plugin-utility-functions/micro_utils";

export default function createVariantPlaceholder(page: PageNode) {
  const toolsPage = isToolsPage();
  const content = figma.createText();
  content.fontSize = 24;
  content.characters = "🫠";
  content.textAlignHorizontal = "CENTER";
  const text = figma.createText();
  text.characters = "N/A";
  text.fontSize = 12;

  const variantPlaceholder = buildAutoLayoutComponent(
    ".DS-variant-placeholder",
    "VERTICAL",
    0,
    0
  );

  variantPlaceholder.resize(60, 60);
  variantPlaceholder.itemSpacing = 4;
  variantPlaceholder.fills = [
    {
      type: "SOLID",
      visible: true,
      opacity: 0.20000000298023224,
      blendMode: "NORMAL",
      color: {
        r: 0.9254902005195618,
        g: 0.1764705926179886,
        b: 0.4745098054409027,
      },
    },
  ];
  variantPlaceholder.strokes = [
    {
      type: "SOLID",
      visible: true,
      opacity: 1,
      blendMode: "NORMAL",
      color: {
        r: 0.9254902005195618,
        g: 0.1764705926179886,
        b: 0.4745098054409027,
      },
    },
  ];
  variantPlaceholder.strokeWeight = 2;
  variantPlaceholder.dashPattern = [2, 2];
  variantPlaceholder.primaryAxisAlignItems = "CENTER";
  variantPlaceholder.counterAxisAlignItems = "CENTER";
  variantPlaceholder.appendChild(text);
  variantPlaceholder.appendChild(content);
  if (toolsPage) {
    toolsPage.appendChild(variantPlaceholder);
    variantPlaceholder.x = 580;
    variantPlaceholder.y = 400;
  }

  return variantPlaceholder;
}
