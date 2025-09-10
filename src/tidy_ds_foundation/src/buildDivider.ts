import { buildAutoLayoutComponent } from "../../plugin-utility-functions/buildAutoLayoutComponent";
import { cloneFrame } from "../../plugin-utility-functions/cloneFrame";

export default function createDividerElements(page: PageNode) {
  const horizontalDivider = buildAutoLayoutComponent(
    ".DS-divider",
    "HORIZONTAL",
    0,
    20
  );
  horizontalDivider.fills = [];
  const divider = figma.createLine();
  divider.name = ".divider-line";
  divider.strokeWeight = 1;
  divider.layoutGrow = 1;
  horizontalDivider.appendChild(divider);
  horizontalDivider.x = 450;
  horizontalDivider.y = 1990;
  horizontalDivider.resize(300, 40);
  const verticalDivider = cloneFrame(horizontalDivider);
  verticalDivider.name = ".DS-divider-vertical";
  page.appendChild(horizontalDivider);
  page.appendChild(verticalDivider);
  configureVerticalDivider(horizontalDivider, verticalDivider);
  divider.strokes = [
    {
      type: "SOLID",
      color: {
        r: 0.8784313797950745,
        g: 0.8784313797950745,
        b: 0.8784313797950745,
      },
    },
  ];

  return horizontalDivider;
}

function configureVerticalDivider(
  original: ComponentNode,
  divider: ComponentNode
) {
  const lineElement = divider.children[0];
  if (lineElement.type === "LINE") {
    lineElement.rotation = 90;
    lineElement.layoutGrow = 0;
    lineElement.layoutAlign = "STRETCH";
    lineElement.strokes = [
      {
        type: "SOLID",
        color: {
          r: 0.8784313797950745,
          g: 0.8784313797950745,
          b: 0.8784313797950745,
        },
      },
    ];
  }
  divider.paddingBottom = 0;
  divider.paddingTop = 0;
  divider.paddingLeft = 20;
  divider.paddingRight = 20;
  divider.primaryAxisSizingMode = "AUTO";
  divider.y = original.y + 80;

  return divider;
}
