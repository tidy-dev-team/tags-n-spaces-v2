//@ts-nocheck

import { getDate } from "../../plugin-utility-functions/getCurrentDate";
import { INTERNAL_TOOLS_PAGE } from "../../plugin-constants/constants";
import { dsGray500, dsGray100 } from "../../plugin-constants/color-styles";

const today = getDate();

function createText(characters: string) {
  const textElement = figma.createText();
  textElement.fontSize = 14;
  textElement.characters = `${characters}`;
  textElement.fontName = {
    family: "Inter",
    style: "Regular",
  };
  textElement.fillStyleId = dsGray500.id;
  textElement.textAutoResize = "WIDTH_AND_HEIGHT";
  textElement.layoutGrow = 0;
  return textElement;
}

function createCell(name: string) {
  const cell = figma.createFrame();
  cell.name = name;
  cell.layoutPositioning = "AUTO";
  cell.layoutMode = "HORIZONTAL";
  cell.counterAxisSizingMode = "AUTO";
  cell.paddingBottom = 16;
  cell.paddingTop = 16;
  cell.paddingLeft = 8;
  cell.paddingRight = 16;
  cell.fills = [];
  return cell;
}

function createRowComponent(name: string) {
  const row = figma.createComponent();
  row.name = name;
  row.layoutPositioning = "AUTO";
  row.layoutMode = "HORIZONTAL";
  row.counterAxisSizingMode = "AUTO";
  row.primaryAxisSizingMode = "FIXED";
  return row;
}

function buildNoteCell(name, width, height, textComponent) {
  const cell = createCell(`${name}`);
  cell.resizeWithoutConstraints(width, height);
  cell.appendChild(textComponent);
  return cell;
}

function buildNoteRow(date: string, version: string, details: string) {
  const dateText = createText(date);
  const versionText = createText("Version");
  const detailsText = createText("Details");

  const noteRow = createRowComponent(".DS-row-note");
  noteRow.addComponentProperty("date", "TEXT", "Date");
  noteRow.addComponentProperty("version", "TEXT", "Version");
  noteRow.addComponentProperty("details", "TEXT", "Details");
  const propNames = Object.keys(noteRow.componentPropertyDefinitions);

  const dateCell = buildNoteCell("date", 120, 110, dateText);
  const datePropName = propNames.filter((name) => name.includes("date"));

  noteRow.appendChild(dateCell);
  dateCell.resize(100, dateCell.height);
  dateText.componentPropertyReferences = {
    characters: datePropName[0],
  };

  const versionCell = buildNoteCell("version", 120, 110, versionText);
  const versionPropName = propNames.filter((name) => name.includes("version"));

  noteRow.appendChild(versionCell);
  versionCell.resize(80, versionCell.height);
  versionText.componentPropertyReferences = {
    characters: versionPropName[0],
  };

  const detailsCell = buildNoteCell("details", 1280, 110, detailsText);
  const detailsPropName = propNames.filter((name) => name.includes("details"));
  noteRow.appendChild(detailsCell);

  detailsText.componentPropertyReferences = {
    characters: detailsPropName[0],
  };
  detailsCell.layoutGrow = 1;

  noteRow.layoutAlign = "STRETCH";
  noteRow.clipsContent = true;
  noteRow.strokeBottomWeight = 1;
  noteRow.strokeStyleId = dsGray100.id;
  return noteRow;
}

function placeNoteRow() {
  const row = buildNoteRow(today, "0.1", "Here be dragons");
  const toolsPage = figma.root.findChild(
    (node) => node.name === INTERNAL_TOOLS_PAGE
  );
  const docFrame = toolsPage.findChild((node) => node.name === "Documentation");
  docFrame.appendChild(row);
  row.x = 200;
  row.y = 400;
  return row;
}

export default placeNoteRow;
