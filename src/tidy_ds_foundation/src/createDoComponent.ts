import { buildAutoLayoutComponent } from "../../plugin-utility-functions/buildAutoLayoutComponent";

export function createDoAndDontComponent(page: PageNode) {
  const doComponent = createDoComponent();
  const dontComponent = createDontComponent();
  const result = figma.combineAsVariants(
    [doComponent, dontComponent],
    figma.currentPage
  );
  result.layoutMode = "HORIZONTAL";
  result.itemSpacing = 12;
  result.name = ".DS dos and donts icons";
  result.x = 200;
  result.y = 740;
  const frame = page.findChild(
    (node) => node.name.toLowerCase() === "documentation"
  );
  if (frame && frame.type === "FRAME") {
    frame.appendChild(result);
  }
  return result;
}

function createDontComponent() {
  const dontComponent = buildAutoLayoutComponent(
    "do=off",
    "HORIZONTAL",
    4,
    4,
    10
  );
  dontComponent.fills = [
    {
      type: "SOLID",
      visible: true,
      opacity: 0,
      blendMode: "NORMAL",
      color: {
        r: 0.9862858057022095,
        g: 0.8560000061988831,
        b: 0.8337142467498779,
      },
    },
  ];
  dontComponent.cornerRadius = 6;
  const dontVector = buildDontVector();
  dontComponent.appendChild(dontVector);
  return dontComponent;
}

function createDoComponent() {
  const doComponent = buildAutoLayoutComponent("do=on", "HORIZONTAL", 4, 4, 10);
  doComponent.fills = [
    {
      type: "SOLID",
      visible: true,
      opacity: 0,
      blendMode: "NORMAL",
      color: {
        r: 0.8863158226013184,
        g: 0.9936841726303101,
        b: 0.9073684215545654,
      },
    },
  ];
  doComponent.cornerRadius = 6;
  const doVector = buildDoVector();
  doComponent.appendChild(doVector);
  return doComponent;
}

function buildDoVector() {
  const vector = figma.createVector();
  vector.vectorNetwork = {
    regions: [
      {
        windingRule: "NONZERO",
        loops: [
          [0, 1, 2, 3],
          [4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
        ],
        fills: [
          {
            type: "SOLID",
            visible: true,
            opacity: 1,
            blendMode: "NORMAL",
            color: {
              r: 0,
              g: 0.6291666626930237,
              b: 0.3271666467189789,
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
          x: -7.36400003579456,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: -7.36400003579456,
        },
      },
      {
        start: 1,
        end: 2,
        tangentStart: {
          x: 0,
          y: 7.36400003579456,
        },
        tangentEnd: {
          x: -7.36400003579456,
          y: 0,
        },
      },
      {
        start: 2,
        end: 3,
        tangentStart: {
          x: 7.36400003579456,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 7.36400003579456,
        },
      },
      {
        start: 3,
        end: 0,
        tangentStart: {
          x: 0,
          y: -7.36400003579456,
        },
        tangentEnd: {
          x: 7.36400003579456,
          y: 0,
        },
      },
      {
        start: 4,
        end: 5,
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
        end: 6,
        tangentStart: {
          x: -0.2600000028610225,
          y: 0.2600000028610225,
        },
        tangentEnd: {
          x: 0.34133336582183915,
          y: 0,
        },
      },
      {
        start: 6,
        end: 7,
        tangentStart: {
          x: -0.34133336582183915,
          y: 0,
        },
        tangentEnd: {
          x: 0.2600000028610225,
          y: 0.2600000028610225,
        },
      },
      {
        start: 7,
        end: 8,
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
          x: -0.5213333616892498,
          y: -0.5213333616892498,
        },
        tangentEnd: {
          x: -0.5213333616892498,
          y: 0.5213333616892498,
        },
      },
      {
        start: 9,
        end: 10,
        tangentStart: {
          x: 0.5213333616892498,
          y: -0.5213333616892498,
        },
        tangentEnd: {
          x: -0.5213333616892498,
          y: -0.5213333616892498,
        },
      },
      {
        start: 10,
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
        start: 11,
        end: 12,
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
        start: 12,
        end: 13,
        tangentStart: {
          x: 0.5213333616892498,
          y: -0.5213333616892498,
        },
        tangentEnd: {
          x: -0.5213333616892498,
          y: -0.5213333616892498,
        },
      },
      {
        start: 13,
        end: 4,
        tangentStart: {
          x: 0.5213333616892498,
          y: 0.5213333616892498,
        },
        tangentEnd: {
          x: 0.5213333616892498,
          y: -0.5213333616892498,
        },
      },
    ],
    vertices: [
      {
        x: 13.333333969116211,
        y: 0,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 0,
        y: 13.333333969116211,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 13.333333969116211,
        y: 26.666667938232422,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 26.666667938232422,
        y: 13.333333969116211,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 20.942668641853377,
        y: 10.276000194994594,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 11.609333591906214,
        y: 19.609335244941757,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 10.666667175292968,
        y: 20.000000953674316,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 9.724000758679722,
        y: 19.609335244941757,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 5.7240005679448585,
        y: 15.609333782641079,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 5.7240005679448585,
        y: 13.724000949414584,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 7.609333401171352,
        y: 13.724000949414584,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 10.666667175292968,
        y: 16.7813347235362,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 19.057333265495252,
        y: 8.3906673617681,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 20.942668641853377,
        y: 8.3906673617681,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
    ],
  };
  vector.vectorPaths = [
    {
      windingRule: "NONZERO",
      data: "M 13.333333969116211 0 C 5.969333933321651 0 0 5.969333933321651 0 13.333333969116211 C 0 20.697334004910772 5.969333933321651 26.666667938232422 13.333333969116211 26.666667938232422 C 20.697334004910772 26.666667938232422 26.666667938232422 20.697334004910772 26.666667938232422 13.333333969116211 C 26.666667938232422 5.969333933321651 20.697334004910772 0 13.333333969116211 0 Z M 20.942668641853377 10.276000194994594 L 11.609333591906214 19.609335244941757 C 11.349333589045191 19.86933524780278 11.008000541114807 20.000000953674316 10.666667175292968 20.000000953674316 C 10.325333809471129 20.000000953674316 9.984000761540745 19.86933524780278 9.724000758679722 19.609335244941757 L 5.7240005679448585 15.609333782641079 C 5.202667206255609 15.088000420951829 5.202667206255609 14.245334311103834 5.7240005679448585 13.724000949414584 C 6.245333929634108 13.202667587725335 7.088000039482102 13.202667587725335 7.609333401171352 13.724000949414584 L 10.666667175292968 16.7813347235362 L 19.057333265495252 8.3906673617681 C 19.578666627184504 7.869334000078851 20.421335280164126 7.869334000078851 20.942668641853377 8.3906673617681 C 21.464002003542628 8.91200072345735 21.464002003542628 9.754666833305345 20.942668641853377 10.276000194994594 Z",
    },
  ];
  vector.fills = [
    {
      type: "SOLID",
      visible: true,
      opacity: 1,
      blendMode: "NORMAL",
      color: {
        r: 0,
        g: 0.6291666626930237,
        b: 0.3271666467189789,
      },
    },
  ];
  vector.strokes = [];
  return vector;
}

function buildDontVector() {
  const vector = figma.createVector();
  vector.vectorNetwork = {
    regions: [
      {
        windingRule: "NONZERO",
        loops: [
          [0, 1, 2, 3],
          [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
        ],
        fills: [
          {
            type: "SOLID",
            visible: true,
            opacity: 1,
            blendMode: "NORMAL",
            color: {
              r: 0.8588235378265381,
              g: 0.21960784494876862,
              b: 0.2823529541492462,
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
          x: -7.373333964665743,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: -7.373333964665743,
        },
      },
      {
        start: 1,
        end: 2,
        tangentStart: {
          x: 0,
          y: 7.373333964665743,
        },
        tangentEnd: {
          x: -7.373333964665743,
          y: 0,
        },
      },
      {
        start: 2,
        end: 3,
        tangentStart: {
          x: 7.373333964665743,
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 7.373333964665743,
        },
      },
      {
        start: 3,
        end: 0,
        tangentStart: {
          x: 0,
          y: -7.373333964665743,
        },
        tangentEnd: {
          x: 7.373333964665743,
          y: 0,
        },
      },
      {
        start: 4,
        end: 5,
        tangentStart: {
          x: 0.5213333616892498,
          y: 0.5213333616892498,
        },
        tangentEnd: {
          x: 0.5213333616892498,
          y: -0.5213333616892498,
        },
      },
      {
        start: 5,
        end: 6,
        tangentStart: {
          x: -0.2600000028610225,
          y: 0.2600000028610225,
        },
        tangentEnd: {
          x: 0.34133336582183915,
          y: 0,
        },
      },
      {
        start: 6,
        end: 7,
        tangentStart: {
          x: -0.34133336582183915,
          y: 0,
        },
        tangentEnd: {
          x: 0.2600000028610225,
          y: 0.2600000028610225,
        },
      },
      {
        start: 7,
        end: 8,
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
          y: 0,
        },
        tangentEnd: {
          x: 0,
          y: 0,
        },
      },
      {
        start: 9,
        end: 10,
        tangentStart: {
          x: -0.2600000028610225,
          y: 0.2600000028610225,
        },
        tangentEnd: {
          x: 0.34133336582183915,
          y: 0,
        },
      },
      {
        start: 10,
        end: 11,
        tangentStart: {
          x: -0.34133336582183915,
          y: 0,
        },
        tangentEnd: {
          x: 0.2600000028610225,
          y: 0.2600000028610225,
        },
      },
      {
        start: 11,
        end: 12,
        tangentStart: {
          x: -0.5213333616892498,
          y: -0.5213333616892498,
        },
        tangentEnd: {
          x: -0.5213333616892498,
          y: 0.5213333616892498,
        },
      },
      {
        start: 12,
        end: 13,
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
        start: 14,
        end: 15,
        tangentStart: {
          x: -0.5213333616892498,
          y: -0.5213333616892498,
        },
        tangentEnd: {
          x: -0.5213333616892498,
          y: 0.5213333616892498,
        },
      },
      {
        start: 15,
        end: 16,
        tangentStart: {
          x: 0.5213333616892498,
          y: -0.5213333616892498,
        },
        tangentEnd: {
          x: -0.5213333616892498,
          y: -0.5213333616892498,
        },
      },
      {
        start: 16,
        end: 17,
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
        start: 17,
        end: 18,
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
        end: 19,
        tangentStart: {
          x: 0.5213333616892498,
          y: -0.5213333616892498,
        },
        tangentEnd: {
          x: -0.5213333616892498,
          y: -0.5213333616892498,
        },
      },
      {
        start: 19,
        end: 20,
        tangentStart: {
          x: 0.5213333616892498,
          y: 0.5213333616892498,
        },
        tangentEnd: {
          x: 0.5213333616892498,
          y: -0.5213333616892498,
        },
      },
      {
        start: 20,
        end: 21,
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
    ],
    vertices: [
      {
        x: 13.333333969116211,
        y: 0,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 0,
        y: 13.333333969116211,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 13.333333969116211,
        y: 26.666667938232422,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 26.666667938232422,
        y: 13.333333969116211,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 19.609335244941757,
        y: 17.724001140149447,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 19.609335244941757,
        y: 19.609335244941757,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 18.666667556762693,
        y: 20.000000953674316,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 17.724001140149447,
        y: 19.609335244941757,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 13.333333969116211,
        y: 15.218666802342703,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 8.942666798082973,
        y: 19.609335244941757,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 8.000000381469725,
        y: 20.000000953674316,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 7.057333964856479,
        y: 19.609335244941757,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 7.057333964856479,
        y: 17.724001140149447,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 11.448001135889717,
        y: 13.333333969116211,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 7.057333964856479,
        y: 8.942666798082973,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 7.057333964856479,
        y: 7.057333964856479,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 8.942666798082973,
        y: 7.057333964856479,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 13.333333969116211,
        y: 11.448001135889717,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 17.724001140149447,
        y: 7.057333964856479,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 19.609335244941757,
        y: 7.057333964856479,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 19.609335244941757,
        y: 8.942666798082973,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
      {
        x: 15.218666802342703,
        y: 13.333333969116211,
        strokeCap: "NONE",
        strokeJoin: "MITER",
        cornerRadius: 0,
        handleMirroring: "NONE",
      },
    ],
  };
  vector.vectorPaths = [
    {
      windingRule: "NONZERO",
      data: "M 13.333333969116211 0 C 5.9600000044504675 0 0 5.9600000044504675 0 13.333333969116211 C 0 20.706667933781954 5.9600000044504675 26.666667938232422 13.333333969116211 26.666667938232422 C 20.706667933781954 26.666667938232422 26.666667938232422 20.706667933781954 26.666667938232422 13.333333969116211 C 26.666667938232422 5.9600000044504675 20.706667933781954 0 13.333333969116211 0 Z M 19.609335244941757 17.724001140149447 C 20.13066860663101 18.2453345018387 20.13066860663101 19.088001883252506 19.609335244941757 19.609335244941757 C 19.349335242080734 19.86933524780278 19.008000922584532 20.000000953674316 18.666667556762693 20.000000953674316 C 18.325334190940854 20.000000953674316 17.98400114301047 19.86933524780278 17.724001140149447 19.609335244941757 L 13.333333969116211 15.218666802342703 L 8.942666798082973 19.609335244941757 C 8.68266679522195 19.86933524780278 8.341333747291564 20.000000953674316 8.000000381469725 20.000000953674316 C 7.658667015647886 20.000000953674316 7.317333967717501 19.86933524780278 7.057333964856479 19.609335244941757 C 6.5360006031672295 19.088001883252506 6.5360006031672295 18.2453345018387 7.057333964856479 17.724001140149447 L 11.448001135889717 13.333333969116211 L 7.057333964856479 8.942666798082973 C 6.5360006031672295 8.421333436393724 6.5360006031672295 7.5786673265457285 7.057333964856479 7.057333964856479 C 7.5786673265457285 6.5360006031672295 8.421333436393724 6.5360006031672295 8.942666798082973 7.057333964856479 L 13.333333969116211 11.448001135889717 L 17.724001140149447 7.057333964856479 C 18.2453345018387 6.5360006031672295 19.088001883252506 6.5360006031672295 19.609335244941757 7.057333964856479 C 20.13066860663101 7.5786673265457285 20.13066860663101 8.421333436393724 19.609335244941757 8.942666798082973 L 15.218666802342703 13.333333969116211 L 19.609335244941757 17.724001140149447 Z",
    },
  ];
  vector.fills = [
    {
      type: "SOLID",
      visible: true,
      opacity: 1,
      blendMode: "NORMAL",
      color: {
        r: 0.8588235378265381,
        g: 0.21960784494876862,
        b: 0.2823529541492462,
      },
    },
  ];
  vector.strokes = [];
  return vector;
}
