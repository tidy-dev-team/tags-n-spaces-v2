// @ts-nocheck

import { nameCleaner } from "../../plugin-utility-functions/micro_utils";
import { addNewTextProperty } from "../../plugin-utility-functions/addNewProperty";
import { INTERNAL_TOOLS_PAGE } from "../../plugin-constants/constants";

function createFrame(
  name = "Main",
  xSize: number,
  ySize: number,
  xPosition: number,
  yPosition = 0
) {
  const frame = figma.createFrame();
  frame.x = xPosition;
  frame.y = yPosition;
  frame.resize(xSize, ySize);
  frame.name = name;
  return frame;
}

//^ create header component
function createHeader(page, title) {
  const header = figma.createComponent();
  const pageName = page.name;
  header.fills = [
    {
      type: "SOLID",
      color: {
        r: 0.9882352948188782,
        g: 0.3137255012989044,
        b: 0,
      },
    },
  ];
  header.name = "Header";
  const textElement = title;
  header.appendChild(textElement);
  textElement.x = 50;
  textElement.y = 50;
  textElement.fontSize = 82;
  textElement.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];
  textElement.characters = `${nameCleaner(pageName)}`;
  textElement.textCase = "UPPER";
  textElement.fontName = {
    family: "Inter",
    style: "Bold",
  };

  header.layoutPositioning = "AUTO";
  header.layoutMode = "HORIZONTAL";
  header.counterAxisAlignItems = "CENTER";
  header.primaryAxisAlignItems = "SPACE_BETWEEN";
  header.paddingLeft = 100;
  header.paddingRight = 100;
  header.resize(3000, 200);

  return header;
}

function createFrames(page) {
  const main = createFrame(nameCleaner(page.name), 3000, 3000, 0, 0);
  const qa = createFrame("QA", 3000, 3000, 3080, 0);
  const docs = createFrame("Documentation", 3000, 3000, 6160, 0);
  const mapping = createFrame("Mapping", 3000, 3000, -3080, 0);
  return [main, qa, docs, mapping];
}

function buildFrames(nodes) {
  const currentPage = figma.currentPage;
  const headerText = figma.createText();
  const header = createHeader(currentPage, headerText);
  nodes.forEach((node) => {
    if (!(node.name.startsWith("⎯") || node.name.startsWith("⋯"))) {
      const currentFrames = createFrames(node);
      currentFrames.forEach((frame) => node.appendChild(frame));
      const frames = node.children.filter((node) => node.type === "FRAME");

      //& find admin page
      if (node.name === INTERNAL_TOOLS_PAGE) {
        frames.forEach((frame) => {
          frame.fills = [
            {
              type: "SOLID",
              color: {
                r: 0.6509804129600525,
                g: 0.01568627543747425,
                b: 0.01568627543747425,
              },
            },
          ];
          if (frame.name === node.name.replace(/[\W_]+/g, " ").trim()) {
            frame.appendChild(header);
            addNewTextProperty(header, headerText, "text", header.parent?.name);
            header.children[0].characters = `${frame.name}`;
          } else {
            const instance = header.createInstance();
            instance.children[0].characters = `${frame.name}`;
            frame.appendChild(instance);
            instance.constraints = { horizontal: "STRETCH", vertical: "MIN" };
          }
        });
      } else {
        frames.forEach((frame) => {
          const instance = header.createInstance();
          instance.children[0].characters = `${frame.name}`;
          frame.appendChild(instance);
          instance.constraints = { horizontal: "STRETCH", vertical: "MIN" };
        });
      }
    }
  });
}

export default buildFrames;
