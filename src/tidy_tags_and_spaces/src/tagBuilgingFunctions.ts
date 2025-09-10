//@ts-nocheck
import { findDocFrame } from "../../plugin-utility-functions/findParentPage";
import { isHackElement } from "./isHackElement";

//^ here we collect all the info on instances
export const elementsCoordinatesAndDimensions = [];
//^ find style applied to text element
function findFontStyleName(textNode: TextNode) {
  if (textNode.textStyleId === "") {
    return "🎨 style not determined";
  } else {
    const foundStyle = figma.getStyleById(textNode.textStyleId);
    if (foundStyle?.remote === false) {
      return foundStyle.name;
    } else {
      return foundStyle.name + " (MISSING LIBRARY)";
    }
  }
}

function isIcon(node: SceneNode) {
  return (
    node.type === "INSTANCE" &&
    node.children.length === 1 &&
    node.children[0].name === "ic" &&
    node.children[0].type === "VECTOR"
  );
}

function addInstancesToArray(node, array) {
  const docFrame = findDocFrame(node);

  array.push([
    node.absoluteBoundingBox.x,
    node.absoluteBoundingBox.y,
    node.absoluteRenderBounds.width,
    node.absoluteRenderBounds.height,
    isIcon(node) ? "Icon" : node.name,
    docFrame ? docFrame.id : node.mainComponent.id,
  ]);
}

export function addTextNodesToArray(node, array): void {
  const styleName = findFontStyleName(node);

  array.push([
    node.absoluteBoundingBox.x,
    node.absoluteBoundingBox.y,
    node.absoluteRenderBounds.width,
    node.height,
    node.name,
    null,
    styleName,
    node.fontName,
    node.fontSize,
  ]);
}
export function findAllNodes(frame, instances, textElements): void {
  figma.skipInvisibleInstanceChildren = true;

  frame.children.forEach((node) => {
    if (node.absoluteBoundingBox && node.width > 0.01 && !isHackElement(node)) {
      if (node.type === "INSTANCE" && instances && !node.name.startsWith("_")) {
        addInstancesToArray(node, elementsCoordinatesAndDimensions);
      }
      if (node.type === "TEXT" && textElements && !node.name.startsWith("_")) {
        addTextNodesToArray(node, elementsCoordinatesAndDimensions);
      } else if (node.children && node.type !== "INSTANCE") {
        findAllNodes(node, instances, textElements);
      }
    }
  });
}

//-> new string of indexes for tags accorging to user input
export function newABC(string, start) {
  const startIndex = string.indexOf(start.toLowerCase());
  const newString = string.slice(startIndex);
  return newString;
}

//-> setting tag direction according to user input
export function getTagInstance(tagDirection, tagComp) {
  if (tagDirection === "top") {
    const tag = tagComp
      .findOne((node) => node.name === "type=bottom line")
      .createInstance();
    return tag;
  }
  if (tagDirection === "right") {
    const tag = tagComp
      .findOne((node) => node.name === "type=left line")
      .createInstance();
    return tag;
  }
  if (tagDirection === "bottom") {
    const tag = tagComp
      .findOne((node) => node.name === "type=top line")
      .createInstance();
    return tag;
  }
  if (tagDirection === "left") {
    const tag = tagComp
      .findOne((node) => node.name === "type=right line")
      .createInstance();
    return tag;
  }
}
//-> add hyperlink to the index label text
export function addLink({ component, link }: { component; link }): void {
  const linkText = component.findOne(
    (node) => node.name === "link" && node.type === "TEXT"
  );
  linkText.hyperlink = { type: "NODE", value: link };
}
