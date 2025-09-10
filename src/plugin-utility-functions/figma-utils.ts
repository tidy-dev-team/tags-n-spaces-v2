import { AtomNames } from "../plugin-constants/constants";

//functions to add new properties to components
export function addNewTextProperty(
  component: ComponentNode,
  textNode: TextNode,
  propName: string,
  propDefault: string
) {
  component.addComponentProperty(`${propName}`, "TEXT", `${propDefault}`);
  const objName = Object.keys(component.componentPropertyDefinitions).find(
    (propertyName) => propertyName.startsWith(propName)
  );
  const references = JSON.parse(
    JSON.stringify(textNode.componentPropertyReferences)
  );
  references.characters = `${objName}`;
  textNode.componentPropertyReferences = references;
}

export function addNewBooleanProperty(
  component: ComponentNode,
  node: SceneNode,
  propName: string,
  propDefault: boolean
) {
  component.addComponentProperty(`${propName}`, "BOOLEAN", propDefault);
  const objName = Object.keys(component.componentPropertyDefinitions).find(
    (propertyName) => propertyName.startsWith(propName)
  );
  const references = JSON.parse(
    JSON.stringify(node.componentPropertyReferences)
  );
  references.visible = `${objName}`;

  node.componentPropertyReferences = references;
}

//functions to build auto layout elements
export function buildAutoLayoutFrame(
  name: string,
  direction: "NONE" | "HORIZONTAL" | "VERTICAL",
  paddingHorizontal = 20,
  paddingVertical = 20,
  itemSpacing = 10
): FrameNode {
  const frame = figma.createFrame();
  frame.layoutMode = direction;
  frame.paddingTop = paddingVertical;
  frame.paddingBottom = paddingVertical;
  frame.paddingLeft = paddingHorizontal;
  frame.paddingRight = paddingHorizontal;
  frame.itemSpacing = itemSpacing;
  frame.counterAxisSizingMode = "AUTO";
  frame.clipsContent = false;
  frame.fills = [];
  frame.name = name;
  return frame;
}

export function buildAutoLayoutComponent(
  name: string,
  direction: "NONE" | "HORIZONTAL" | "VERTICAL",
  paddingHorizontal = 20,
  paddingVertical = 20,
  itemSpacing = 10
): ComponentNode {
  const frame = figma.createComponent();
  frame.layoutMode = direction;
  frame.paddingBottom = paddingVertical;
  frame.paddingLeft = paddingHorizontal;
  frame.paddingRight = paddingHorizontal;
  frame.paddingTop = paddingVertical;
  frame.itemSpacing = itemSpacing;
  frame.counterAxisSizingMode = "AUTO";
  frame.name = name;
  return frame;
}

//functions to build color styles
export function hexToRGB(hex: string): { r: number; g: number; b: number } {
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;

  const colors = {
    r: r,
    g: g,
    b: b,
  };
  return colors;
}

export function createPaintStyle(name: string, hex: string) {
  const baseStyle = figma.createPaintStyle();
  baseStyle.name = name;

  baseStyle.paints = [
    {
      type: "SOLID",
      visible: true,
      opacity: 1,
      blendMode: "NORMAL",
      color: hexToRGB(hex),
    },
  ];
  return baseStyle;
}

export function getLocalColorStyle(name: string) {
  const styles = figma.getLocalPaintStyles();
  const newStyle = styles.find((style) => style.name === name);
  return newStyle;
}

export function setColorStyle(name: string, hex: string): PaintStyle {
  const existingStyle = getLocalColorStyle(name);
  if (existingStyle) {
    return existingStyle;
  } else {
    const newStyle = createPaintStyle(name, hex);
    return newStyle;
  }
}

export function convertHexToHSL(hex: string) {
  let r = hexToRGB(hex).r;
  let g = hexToRGB(hex).g;
  let b = hexToRGB(hex).b;
  r /= 255;
  g /= 255;
  b /= 255;
  const l = Math.max(r, g, b);
  const s = l - Math.min(r, g, b);
  const h = s
    ? l === r
      ? (g - b) / s
      : l === g
      ? 2 + (b - r) / s
      : 4 + (r - g) / s
    : 0;
  return [
    Math.round(60 * h < 0 ? 60 * h + 360 : 60 * h),
    Math.round(
      100 * (s ? (l <= 0.5 ? s / (2 * l - s) : s / (2 - (2 * l - s))) : 0)
    ),
    Math.round((100 * (2 * l - s)) / 2),
  ];
}

// functions for moving nodes in document
export function elevateToTheTop(node: SceneNode, page: PageNode) {
  const absX = node.absoluteTransform[0][2];
  const absY = node.absoluteTransform[1][2];

  page.appendChild(node);
  node.x = absX;
  node.y = absY;
}

// functions for finding nodes
export function findAllTextNodes(...args: any): TextNode[] {
  const nodes = Array.from(args);
  const result: TextNode[] = [];
  nodes.forEach((node: any) => {
    const textNodes = node.findAllWithCriteria({ types: ["TEXT"] });
    result.push(...textNodes);
  });
  return result;
}

export function findAllAutolayoutFrames(node: InstanceNode | FrameNode) {
  const arr: FrameNode[] = [];
  if (node.layoutMode && node.layoutMode !== "NONE") {
    const alNodes = node.findAll((node) => {
      return node.type === "FRAME" &&
        node.layoutMode &&
        node.layoutMode !== "NONE"
        ? true
        : false;
    });
    alNodes.forEach((node) => {
      if (node.type === "FRAME") arr.push(node);
    });
  }
  return arr;
}

export function findMasterComponent(node: InstanceNode) {
  const immediateMaster = node.mainComponent;
  const masterParent = immediateMaster?.parent;
  const trueMaster =
    masterParent?.type === "COMPONENT_SET" ? masterParent : immediateMaster;
  return trueMaster;
}

// function to get date
export function getDate() {
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, "0");
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const yyyy = today.getFullYear();
  return dd + "." + mm + "." + yyyy;
}

// find string in object values (arrays of strings)
export function findAtomName(
  str: string,
  atomNames: AtomNames
): string | number {
  const result = [];
  for (const [key, value] of Object.entries(atomNames)) {
    for (const val of value) {
      if (str.toLowerCase().includes(val)) {
        const stringArr = str.split(" ");
        const index = stringArr.indexOf(val);
        result.push([index, key]);
        // return key;
      }
    }
  }
  if (result.length > 0) {
    const smallestChildArray = result.reduce((acc, cur) => {
      if (cur[0] < acc[0]) {
        return cur;
      } else {
        return acc;
      }
    });
    return smallestChildArray[1];
  } else {
    return "not found";
  }
}

// mute console
const ___log = console.log;
/**
 * Silences console.log
 * Undo this effect by calling unmute().
 */
export function mute() {
  console.log = function () {
    //
  };
}
/**
 * Un-silences console.log
 */
export function unmute() {
  console.log = ___log;
}
