//@ts-nocheck

import setColorStyle from "../../plugin-utility-functions/colorStyles";
import {
  INTERNAL_TOOLS_PAGE,
  DS_SIZE_MARKER,
} from "../../plugin-constants/constants";
import { dsPink500, dsGray900 } from "../../plugin-constants/color-styles";

const dsWhite = setColorStyle("ds-admin/White", "FFFFFF");
const dsSpacingMarker = setColorStyle("ds-admin/Spacings", "E0851D");
const emptyFill = [
  {
    type: "SOLID",
    visible: false,
    opacity: 1,
    blendMode: "NORMAL",
    color: {
      r: 1,
      g: 1,
      b: 1,
    },
  },
];

function addTextProperty(component, textNode) {
  component.addComponentProperty("text", "TEXT", `16`);
  const objName = Object.keys(component.componentPropertyDefinitions)[0];
  textNode.componentPropertyReferences = { characters: `${objName}` };
}

function createMarkerLines(position) {
  const frame = figma.createFrame();
  frame.fills = emptyFill;
  frame.strokeStyleId = dsSpacingMarker.id;
  const line = figma.createLine();
  frame.appendChild(line);
  line.strokeWeight = 1;
  line.strokeStyleId = dsSpacingMarker.id;
  if (position === "top" || position === "bottom") {
    frame.strokeLeftWeight = 1;
    frame.strokeRightWeight = 1;
    line.constraints = {
      horizontal: "STRETCH",
      vertical: "CENTER",
    };
    line.y = 50;
    frame.resize(16, 5);
  }
  if (position === "left" || position === "right") {
    frame.strokeTopWeight = 1;
    frame.strokeBottomWeight = 1;
    line.constraints = {
      horizontal: "CENTER",
      vertical: "STRETCH",
    };
    line.rotation = 90;
    frame.resize(5, 15);
    line.x = 3;
    line.y = 15;
  }
  frame.strokeStyleId = dsPink500.id;
  line.strokeStyleId = dsPink500.id;
  frame.name = `${DS_SIZE_MARKER}-marker`;
  frame.layoutAlign = "STRETCH";

  return frame;
}

function createAnatomySpacingsText(size) {
  const meterValue = figma.createText();
  meterValue.fontSize = 14;
  meterValue.fontName = {
    family: "Inter",
    style: "Regular",
  };
  meterValue.characters = `${size}`;
  meterValue.fillStyleId = dsSpacingMarker.id;
  meterValue.name = `${DS_SIZE_MARKER}-value`;
  meterValue.layoutAlign = "INHERIT";
  meterValue.textAlignHorizontal = "CENTER";
  meterValue.fillStyleId = dsGray900.id;
  return meterValue;
}

function createAnatomySpacingsMeter(size, position) {
  const meter = figma.createFrame();
  const marker = createMarkerLines(position);
  const value = createAnatomySpacingsText(size);
  // meter.resize(16, 32);
  meter.layoutPositioning = "AUTO";
  meter.itemSpacing = 0;
  meter.layoutAlign = "STRETCH";
  meter.layoutGrow = 0;
  meter.layoutMode = "VERTICAL";
  meter.counterAxisAlignItems = "CENTER";

  if (position === "top") {
    meter.appendChild(value);
    meter.appendChild(marker);
    meter.paddingBottom = 8;
  }
  if (position === "bottom") {
    meter.appendChild(marker);
    meter.appendChild(value);
    meter.paddingTop = 8;
  }
  if (position === "left") {
    meter.layoutMode = "HORIZONTAL";
    meter.appendChild(value);
    meter.appendChild(marker);
    meter.paddingRight = 8;
  }
  if (position === "right") {
    meter.layoutMode = "HORIZONTAL";
    meter.appendChild(marker);
    meter.appendChild(value);
    meter.paddingLeft = 8;
  }

  meter.itemSpacing = 4;

  meter.name = `${DS_SIZE_MARKER}-element`;
  meter.fills = emptyFill;
  meter.clipsContent = false;

  return meter;
}

function createAnatomySpacings(size, position) {
  const spacingMarker = figma.createComponent();

  //autolayout
  spacingMarker.layoutPositioning = "AUTO";
  spacingMarker.layoutAlign = "STRETCH";

  const meter = createAnatomySpacingsMeter(size, position);
  if (position === "top") {
    spacingMarker.name = "position=top";
    spacingMarker.appendChild(meter);
  }
  if (position === "bottom") {
    spacingMarker.name = "position=bottom";
    spacingMarker.appendChild(meter);
  }
  if (position === "left") {
    spacingMarker.name = "position=left";
    spacingMarker.appendChild(meter);
  }
  if (position === "right") {
    spacingMarker.name = "position=right";
    spacingMarker.appendChild(meter);
  }

  if (position === "top" || position === "bottom") {
    spacingMarker.layoutMode = "VERTICAL";
  }
  if (position === "left" || position === "right") {
    spacingMarker.layoutMode = "HORIZONTAL";
  }
  const valueText = meter.children.find((node) => node.type === "TEXT");
  addTextProperty(spacingMarker, valueText);
  return spacingMarker;
}

function addAnatomySizeToTools() {
  const toolsPage = figma.root.findChild(
    (node) => node.name === INTERNAL_TOOLS_PAGE
  );

  const spacingTop = createAnatomySpacings("16", "top");
  const spacingBottom = createAnatomySpacings("16", "bottom");
  const spacingLeft = createAnatomySpacings("16", "left");
  const spacingRight = createAnatomySpacings("16", "right");

  const spacings = [spacingTop, spacingBottom, spacingLeft, spacingRight];
  spacings.forEach((node) => toolsPage.appendChild(node));
  const spacingComponentSet = figma.combineAsVariants(spacings, toolsPage);

  spacingComponentSet.name = DS_SIZE_MARKER;
  spacingComponentSet.x = 900;
  spacingComponentSet.y = 1320;
  spacingComponentSet.layoutPositioning = "AUTO";
  spacingComponentSet.layoutMode = "HORIZONTAL";
  spacingComponentSet.itemSpacing = 20;
  spacingComponentSet.fillStyleId = dsWhite.id;
  spacingComponentSet.paddingBottom = 20;
  spacingComponentSet.paddingTop = 20;
  spacingComponentSet.paddingLeft = 20;
  spacingComponentSet.paddingRight = 20;
  spacingComponentSet.cornerRadius = 28;
  return spacingComponentSet;
}

export default addAnatomySizeToTools;
