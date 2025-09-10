/* eslint-disable @typescript-eslint/no-loss-of-precision */
import { buildAutoLayoutComponent } from "../../plugin-utility-functions/buildAutoLayoutComponent";
import { isToolsPage } from "../../plugin-utility-functions/micro_utils";
import { buildAutoLayoutFrame } from "../../plugin-utility-functions/buildAutoLayoutFrame";
import { addNewTextProperty } from "../../plugin-utility-functions/addNewProperty";

export default function createExternalLinkComp(page: PageNode) {
  const toolsPage = isToolsPage();
  const content = figma.createText();
  const icon = buildLinkIcon();
  content.fontSize = 14;
  content.fontName = {
    family: "Inter",
    style: "Semi Bold",
  };
  content.characters = "Link";
  content.textAlignHorizontal = "LEFT";
  content.hyperlink = {
    type: "URL",
    value: "http://www.wearekido.com",
  };

  const externalLinkComp = buildAutoLayoutComponent(
    ".DS-external-link",
    "HORIZONTAL",
    16,
    8
  );

  externalLinkComp.cornerRadius = 4;
  externalLinkComp.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];
  externalLinkComp.primaryAxisAlignItems = "CENTER";
  externalLinkComp.counterAxisAlignItems = "CENTER";
  externalLinkComp.appendChild(content);
  addNewTextProperty(externalLinkComp, content, "text", "Link");
  externalLinkComp.appendChild(icon);
  externalLinkComp.paddingLeft = 24;
  externalLinkComp.strokes = [
    {
      type: "SOLID",
      color: {
        r: 0.8784313797950745,
        g: 0.8784313797950745,
        b: 0.8784313797950745,
      },
    },
  ];
  externalLinkComp.strokeWeight = 1;
  if (toolsPage) {
    toolsPage.appendChild(externalLinkComp);
    externalLinkComp.x = 680;
    externalLinkComp.y = 400;
  }
  // addLink({ component: externalLinkComp, link: "www.wearekido.com" });
  page.appendChild(externalLinkComp);
  return externalLinkComp;
}

function buildLinkIcon() {
  const iconFrame = buildAutoLayoutFrame("icon", "HORIZONTAL", 0, 0);
  const iconVector = figma.createVector();
  iconVector.vectorNetwork = {
    regions: [
      {
        windingRule: "NONZERO",
        loops: [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]],
        fills: [
          {
            type: "SOLID",
            visible: true,
            opacity: 1,
            blendMode: "NORMAL",
            color: {
              r: 0,
              g: 0.4588237404823303,
              b: 0.8823529481887817,
            },
          },
        ],
        fillStyleId: "",
      },
      {
        windingRule: "NONZERO",
        loops: [
          [
            15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
            32, 33, 34, 35, 36, 37, 38,
          ],
        ],
        fills: [
          {
            type: "SOLID",
            visible: true,
            opacity: 1,
            blendMode: "NORMAL",
            color: {
              r: 0,
              g: 0.4588237404823303,
              b: 0.8823529481887817,
            },
          },
        ],
        fillStyleId: "",
      },
    ],
    segments: [
      {
        start: 0,
        end: 1,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 1,
        end: 2,
        tangentStart: {
          x: -0.2928929328918457,
          y: 0.2928924560546875,
        },
        tangentEnd: {
          x: -0.2928929328918457,
          y: -0.2928924560546875,
        },
      },
      {
        start: 2,
        end: 3,
        tangentStart: {
          x: 0.2928934097290039,
          y: 0.2928934097290039,
        },
        tangentEnd: {
          x: -0.2928934097290039,
          y: 0.2928934097290039,
        },
      },
      {
        start: 3,
        end: 4,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 5,
        end: 4,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 6,
        end: 5,
        tangentStart: {
          x: -0.4142131805419922,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0.4142136573791504,
        },
      },
      {
        start: 7,
        end: 6,
        tangentStart: {
          x: 0,
          y: 0.4142136573791504,
        },
        tangentEnd: {
          x: 0.4142131805419922,
          y: 0,
        },
      },
      {
        start: 8,
        end: 7,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 8,
        end: 9,
        tangentStart: {
          x: 0,
          y: -0.1919417381286621,
        },
        tangentEnd: {
          x: 0.14644622802734375,
          y: 0.1464466005563736,
        },
      },
      {
        start: 9,
        end: 10,
        tangentStart: {
          x: -0.07190704345703125,
          y: -0.07190749049186707,
        },
        tangentEnd: {
          x: 0.08845901489257812,
          y: 0.03659983351826668,
        },
      },
      {
        start: 11,
        end: 10,
        tangentStart: {
          x: 0.10169219970703125,
          y: 0,
        },
        tangentEnd: {
          x: -0.08843040466308594,
          y: -0.036670029163360596,
        },
      },
      {
        start: 12,
        end: 11,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 13,
        end: 12,
        tangentStart: {
          x: 0,
          y: -0.4142135679721832,
        },
        tangentEnd: {
          x: -0.4142131805419922,
          y: 0,
        },
      },
      {
        start: 14,
        end: 13,
        tangentStart: {
          x: -0.4142131805419922,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0.41421353816986084,
        },
      },
      {
        start: 0,
        end: 14,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 15,
        end: 16,
        tangentStart: {
          x: -0.7293453216552734,
          y: 0,
        },
        tangentEnd: {
          x: 0.5157250165939331,
          y: -0.5157251358032227,
        },
      },
      {
        start: 17,
        end: 15,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 18,
        end: 17,
        tangentStart: {
          x: 0,
          y: -0.4142136573791504,
        },
        tangentEnd: {
          x: 0.4142131805419922,
          y: 0,
        },
      },
      {
        start: 19,
        end: 18,
        tangentStart: {
          x: 0.4142131805419922,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0.4142136573791504,
        },
      },
      {
        start: 20,
        end: 19,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 21,
        end: 20,
        tangentStart: {
          x: 0.23442041873931885,
          y: -0.2344202995300293,
        },
        tangentEnd: {
          x: -0.33152079582214355,
          y: 0,
        },
      },
      {
        start: 22,
        end: 21,
        tangentStart: {
          x: 0,
          y: -0.33152103424072266,
        },
        tangentEnd: {
          x: -0.23442041873931885,
          y: 0.2344202995300293,
        },
      },
      {
        start: 23,
        end: 22,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 24,
        end: 23,
        tangentStart: {
          x: -0.23442041873931885,
          y: -0.2344207763671875,
        },
        tangentEnd: {
          x: 0,
          y: 0.33152103424072266,
        },
      },
      {
        start: 25,
        end: 24,
        tangentStart: {
          x: -0.33152031898498535,
          y: 0,
        },
        tangentEnd: {
          x: 0.23442089557647705,
          y: 0.2344207763671875,
        },
      },
      {
        start: 26,
        end: 25,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 27,
        end: 26,
        tangentStart: {
          x: -0.2344207763671875,
          y: 0.2344207763671875,
        },
        tangentEnd: {
          x: 0.33152008056640625,
          y: 0,
        },
      },
      {
        start: 28,
        end: 27,
        tangentStart: {
          x: 0,
          y: 0.33152008056640625,
        },
        tangentEnd: {
          x: 0.2344207763671875,
          y: -0.2344207763671875,
        },
      },
      {
        start: 29,
        end: 28,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 30,
        end: 29,
        tangentStart: {
          x: -0.4142131805419922,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: -0.4142131805419922,
        },
      },
      {
        start: 31,
        end: 30,
        tangentStart: {
          x: 0,
          y: -0.4142131805419922,
        },
        tangentEnd: {
          x: 0.4142131805419922,
          y: 0,
        },
      },
      {
        start: 32,
        end: 31,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 33,
        end: 32,
        tangentStart: {
          x: 0.5157251358032227,
          y: -0.5157241821289062,
        },
        tangentEnd: {
          x: 0,
          y: 0.7293462753295898,
        },
      },
      {
        start: 34,
        end: 33,
        tangentStart: {
          x: 0.7293462753295898,
          y: 0,
        },
        tangentEnd: {
          x: -0.5157241821289062,
          y: 0.5157260894775391,
        },
      },
      {
        start: 35,
        end: 34,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 36,
        end: 35,
        tangentStart: {
          x: 0.515724778175354,
          y: 0.5157260894775391,
        },
        tangentEnd: {
          x: -0.7293457984924316,
          y: 0,
        },
      },
      {
        start: 37,
        end: 36,
        tangentStart: {
          x: 0,
          y: 0.7293453216552734,
        },
        tangentEnd: {
          x: -0.5157250165939331,
          y: -0.5157241821289062,
        },
      },
      {
        start: 38,
        end: 37,
        tangentStart: {
          x: 0,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 16,
        end: 38,
        tangentStart: {
          x: -0.5157251358032227,
          y: 0.5157251358032227,
        },
        tangentEnd: {
          x: 0,
          y: -0.7293453216552734,
        },
      },
    ],
    vertices: [
      {
        x: 14.939339637756348,
        y: 1.5,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 6.219669818878174,
        y: 10.219670295715332,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 6.219669818878174,
        y: 11.280329704284668,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 7.280330181121826,
        y: 11.280329704284668,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 16,
        y: 2.5606606006622314,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 16,
        y: 5.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 16.75,
        y: 6.5,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 17.5,
        y: 5.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 17.5,
        y: 0.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 17.280330657958984,
        y: 0.21966992318630219,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 17.03708839416504,
        y: 0.05690893903374672,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 16.75,
        y: 0,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 11.75,
        y: 0,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 11,
        y: 0.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 11.75,
        y: 1.5,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 2.75,
        y: 3,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 0.805456280708313,
        y: 3.8054561614990234,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 7.75,
        y: 3,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 8.5,
        y: 3.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 7.75,
        y: 4.5,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 2.75,
        y: 4.5,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 1.8661164045333862,
        y: 4.866116523742676,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 1.5,
        y: 5.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 1.5,
        y: 14.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 1.8661164045333862,
        y: 15.633883476257324,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 2.75,
        y: 16,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 11.75,
        y: 16,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 12.633883476257324,
        y: 15.633883476257324,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 13,
        y: 14.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 13,
        y: 9.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 13.75,
        y: 9,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 14.5,
        y: 9.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 14.5,
        y: 14.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 13.69454288482666,
        y: 16.694541931152344,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 11.75,
        y: 17.5,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 2.75,
        y: 17.5,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 0.805456280708313,
        y: 16.694541931152344,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 0,
        y: 14.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 0,
        y: 5.75,
        strokeCap: "ROUND",
        strokeJoin: "ROUND",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
    ],
  };
  iconVector.fills = [
    {
      type: "SOLID",
      color: {
        r: 0,
        g: 0.4588235318660736,
        b: 0.8823529481887817,
      },
    },
  ];
  iconVector.strokes = [];
  iconFrame.resize(24, 24);
  iconFrame.appendChild(iconVector);
  iconFrame.primaryAxisAlignItems = "CENTER";
  iconFrame.counterAxisAlignItems = "CENTER";
  return iconFrame;
}
