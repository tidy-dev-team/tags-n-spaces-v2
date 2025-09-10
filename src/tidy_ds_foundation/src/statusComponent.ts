// @ts-nocheck
import { INTERNAL_TOOLS_PAGE } from "../../plugin-constants/constants";

function createStatusComponent(name, textColor, backgroundColor) {
  const statusComponent = figma.createComponent();
  const statusText = figma.createText();
  statusComponent.appendChild(statusText);

  // component settings
  statusComponent.fills = backgroundColor;
  // statusComponent.resize(500, 68);
  statusComponent.cornerRadius = 50;
  statusComponent.name = `status=${name}`;
  statusComponent.constraints = {
    horizontal: "MIN",
    vertical: "MIN",
  };
  //* set auto layout
  statusComponent.layoutPositioning = "AUTO";
  statusComponent.layoutMode = "HORIZONTAL";
  statusComponent.counterAxisAlignItems = "CENTER";
  statusComponent.primaryAxisAlignItems = "CENTER";

  // set padding
  statusComponent.paddingRight = 40;
  statusComponent.paddingLeft = 40;
  statusComponent.paddingTop = 60;
  statusComponent.paddingBottom = 60;

  // component text settings
  statusText.fontSize = 32;
  statusText.fills = textColor;
  statusText.characters = name;
  statusText.textCase = "UPPER";
  statusText.fontName = {
    family: "Inter",
    style: "Bold",
  };
  statusComponent.resize(statusComponent.width, 72);

  return statusComponent;
}

const fillsPending = [
  {
    type: "SOLID",
    color: {
      r: 0.45490196347236633,
      g: 0,
      b: 0.9098039269447327,
    },
  },
];
const fillsWip = [
  {
    type: "SOLID",
    color: {
      r: 1,
      g: 0.8235294222831726,
      b: 0.12156862765550613,
    },
  },
];
const fillsFixes = [
  {
    type: "SOLID",
    color: {
      r: 0.8470588326454163,
      g: 0.16470588743686676,
      b: 0.2549019753932953,
    },
  },
];
const fillsReview = [
  {
    type: "SOLID",
    color: {
      r: 0,
      g: 0.2980392277240753,
      b: 0.6196078658103943,
    },
  },
];
const fillsTbd = [
  {
    type: "SOLID",
    color: {
      r: 0.3607843220233917,
      g: 0.3607843220233917,
      b: 0.3607843220233917,
    },
  },
];
const fillsApproved = [
  {
    type: "SOLID",
    color: {
      r: 0.03921568766236305,
      g: 0.5215686559677124,
      b: 0.20392157137393951,
    },
  },
];
const fillsGray900 = [
  {
    type: "SOLID",
    color: {
      r: 0.16078431904315948,
      g: 0.16078431904315948,
      b: 0.16078431904315948,
    },
  },
];
const fillsWhite = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];

function buildStatusComponents() {
  const pages = figma.root.children;
  const statusPending = createStatusComponent(
    "pending",
    fillsWhite,
    fillsPending
  );
  const statusInProgress = createStatusComponent("wip", fillsGray900, fillsWip);
  const statusFixes = createStatusComponent("fixes", fillsWhite, fillsFixes);
  const statusReview = createStatusComponent("review", fillsWhite, fillsReview);
  const statusTBD = createStatusComponent("tbd", fillsWhite, fillsTbd);
  const statusApproved = createStatusComponent(
    "approved",
    fillsWhite,
    fillsApproved
  );

  const statusInstance = statusPending.createInstance();

  const internalToolsPage = pages.filter(
    (page) => page.name === INTERNAL_TOOLS_PAGE
  );

  const internalToolsFrame = internalToolsPage[0].children[0];
  const header = internalToolsFrame.children[0];

  internalToolsFrame.appendChild(statusPending);
  statusPending.x = 200;
  statusPending.y = 400;

  internalToolsFrame.appendChild(statusInProgress);
  statusInProgress.x = 200;
  statusInProgress.y = 520;

  internalToolsFrame.appendChild(statusFixes);
  statusFixes.x = 200;
  statusFixes.y = 640;

  internalToolsFrame.appendChild(statusReview);
  statusReview.x = 200;
  statusReview.y = 760;

  internalToolsFrame.appendChild(statusTBD);
  statusTBD.x = 200;
  statusTBD.y = 880;

  internalToolsFrame.appendChild(statusApproved);
  statusApproved.x = 200;
  statusApproved.y = 1000;

  header.appendChild(statusInstance);

  const status = figma.combineAsVariants(
    [
      statusPending,
      statusInProgress,
      statusFixes,
      statusReview,
      statusTBD,
      statusApproved,
    ],
    internalToolsFrame
  );
  status.name = ".DS-status";
  status.fills = fillsWhite;
  status.layoutPositioning = "AUTO";
  status.layoutMode = "VERTICAL";
  status.counterAxisSizingMode = "AUTO";
  status.itemSpacing = 12;
  status.paddingBottom = 20;
  status.paddingTop = 20;
  status.paddingLeft = 20;
  status.paddingRight = 20;
  status.cornerRadius = 64;
  return status;
  // elevateToTheTop(status, internalToolsPage);
}

export default buildStatusComponents;
