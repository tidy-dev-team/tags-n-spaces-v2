//@ts-nocheck
import { findDocFrame } from "../../plugin-utility-functions/findParentPage";
import { isHackElement } from "./isHackElement";
import {
  abc,
  NUMERIC_INDEXES,
  ALPHABETIC_LOWERCASE,
  ALPHABETIC_UPPERCASE,
  GEOMETRIC_SHAPES,
  CIRCLED_NUMBERS,
  INDEX_SCHEMES,
} from "../../plugin-constants/constants";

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

//-> Enhanced index generation with support for unlimited indexes
export function newABC(string, start) {
  const startIndex = string.indexOf(start.toLowerCase());
  const newString = string.slice(startIndex);
  return newString;
}

//-> Generate index string for element at given position
export function generateIndexForPosition(
  position: number,
  indexScheme: string = abc
): string {
  // Handle numeric schemes separately
  if (indexScheme === NUMERIC_INDEXES) {
    return String(position + 1); // Return numbers starting from 1
  }
  
  const schemeLength = indexScheme.length;

  if (position < schemeLength) {
    // Single character index
    return indexScheme[position];
  } else {
    // Multi-character index for positions beyond single character limit
    const firstChar = Math.floor(position / schemeLength);
    const secondChar = position % schemeLength;

    if (firstChar < schemeLength) {
      // Two character combination (e.g., "aa", "ab", "ac"...)
      return indexScheme[firstChar] + indexScheme[secondChar];
    } else {
      // Three character combination for very large numbers
      const thirdCharIndex = Math.floor(firstChar / schemeLength);
      const secondCharIndex = firstChar % schemeLength;
      return (
        indexScheme[thirdCharIndex] +
        indexScheme[secondCharIndex] +
        indexScheme[secondChar]
      );
    }
  }
}

//-> Generate array of indexes for given count and scheme
export function generateIndexArray(
  count: number,
  startChar: string = "a",
  indexScheme: string = abc
): string[] {
  const indexes: string[] = [];
  
  // For numeric schemes, start from 1 instead of looking for startChar
  if (indexScheme === NUMERIC_INDEXES) {
    for (let i = 0; i < count; i++) {
      indexes.push(String(i + 1)); // Start from 1, not 0
    }
    return indexes;
  }
  
  // For non-numeric schemes, use the original logic
  const startIndex = indexScheme.indexOf(startChar.toLowerCase());
  
  for (let i = 0; i < count; i++) {
    const position = startIndex + i;
    indexes.push(generateIndexForPosition(position, indexScheme));
  }

  return indexes;
}

//-> Smart index generation based on element count
export function generateSmartIndexes(
  elementCount: number,
  preferences?: {
    scheme?: "default" | "numeric" | "alphabetic" | "geometric" | "circled";
    startChar?: string;
    avoidAmbiguous?: boolean;
  }
): string[] {
  const {
    scheme = "default",
    startChar = "a",
    avoidAmbiguous = true,
  } = preferences || {};

  let selectedScheme: string;

  // Select appropriate scheme based on element count and preferences
  switch (scheme) {
    case "numeric":
      selectedScheme = NUMERIC_INDEXES;
      break;
    case "alphabetic":
      selectedScheme = ALPHABETIC_LOWERCASE;
      break;
    case "geometric":
      selectedScheme = GEOMETRIC_SHAPES;
      break;
    case "circled":
      selectedScheme = CIRCLED_NUMBERS;
      break;
    default:
      selectedScheme = abc;
  }

  // Remove ambiguous characters if requested (but not for pure numeric schemes)
  if (avoidAmbiguous && scheme !== "numeric") {
    selectedScheme = selectedScheme
      .replace(/[0oO]/g, "") // Remove 0, o, O that can be confusing
      .replace(/[1lI]/g, "") // Remove 1, l, I that can be confusing
      .replace(/[2zZ]/g, ""); // Remove potentially confusing characters
  }

  // For small counts, use optimal schemes
  if (elementCount <= 10 && scheme === "default") {
    selectedScheme = ALPHABETIC_LOWERCASE; // a-j is clearest for small sets
  } else if (elementCount <= 26 && scheme === "default") {
    selectedScheme = ALPHABETIC_LOWERCASE; // Full alphabet for medium sets
  }

  return generateIndexArray(elementCount, startChar, selectedScheme);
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
