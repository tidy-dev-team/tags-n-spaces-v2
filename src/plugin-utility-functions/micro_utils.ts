// @ts-nocheck
import { INTERNAL_TOOLS_PAGE } from "../plugin-constants/constants";
//! utilities that may be usefull in other plugins

//^ 0.checks if Internal Tools Page exists in document
export function isToolsPage() {
  const toolsPage = figma.root.findChild(
    (node) => node.name === INTERNAL_TOOLS_PAGE
  );
  if (toolsPage) {
    return toolsPage;
  } else {
    return null;
  }
}

//^ 2.element - component with properties
//^ name - property name (or part of the name)
//^ value - new value for property
export function setTextProps(element, name, value) {
  const propList = element.componentProperties;
  for (const property in propList) {
    if (property.startsWith(`${name}`)) {
      const newProps = {};
      newProps[property] = `${value}`;
      element.setProperties(newProps);
    }
  }
}

//^ 3.check if selection = frame, instance or component
//^ const accepedTypes = ["FRAME", "INSTANCE", "COMPONENT"];
export function checkSelection(selection, accepedTypes) {
  if (selection.length === 0) {
    figma.notify("select something!");
    figma.closePlugin();
    return;
  }
  if (accepedTypes.includes(selection[0].type) === false) {
    figma.notify("please, select frame, component or instance");
    figma.closePlugin();
    return;
  }
}

//^ 4.find text node inside larger element and set it's text content
export function setText(instance, nodeName: string, characters: string) {
  const cellText = instance.findOne(
    (node) => node.name === nodeName && node.type === "TEXT"
  );
  cellText.characters = characters;
}

//^ 7.build pages from text array of names
export function buildPages(pages) {
  for (const page of pages) {
    const newPage = figma.createPage();
    newPage.name = page;
  }
}

//^ 8.get text node's font
export function getFonts(textNode: TextNode) {
  const font = textNode.fontName.family;
  const style = textNode.fontName.style;

  return { family: `${font}`, style: `${style}` };
}

//^ 10.remove all non-alphabetical symbols
export function nameCleaner(name) {
  return name.replace(/[\W_]+/g, " ").trim();
}
