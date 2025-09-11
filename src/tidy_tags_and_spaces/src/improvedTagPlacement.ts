// @ts-nocheck
/**
 * Improved Tag Placement Algorithm
 *
 * Rules:
 * 1. Elements closer to a given side of the frame should have tags on the same side
 * 2. Avoid tag stems crossing each other or other tagged elements
 * 3. For tags with overlapping positions, apply micro-shifts and length adjustments
 */

import { computeMaximumBounds } from "@create-figma-plugin/utilities";
import { abc } from "../../plugin-constants/constants";
import { setTextProps } from "../../plugin-utility-functions/micro_utils";
import { getToolComp } from "../../plugin-utility-functions/isToolComp";
import { buildIndexesFrame } from "./tns_subFunctions";
import {
  newABC,
  findAllNodes,
  elementsCoordinatesAndDimensions,
  getTagInstance,
  addLink,
  generateSmartIndexes,
} from "./tagBuilgingFunctions";
import { setVariantProps } from "../../plugin-utility-functions/setVariantProps";
import { getEffects } from "./getEffects";
import { makeLabelTextFlow } from "../../tidy_doc/src/buildDocumentationBlock";

// Constants for tag positioning
const TAG_DISTANCE_FROM_OBJECT = 2;
const TAG_MICRO_SHIFT = 20; // Shift amount for overlapping tags
const TAG_LENGTH_EXTENSION = 15; // Additional length for overlapping tags
const COLLISION_THRESHOLD = 30; // Minimum distance between tag stems

interface ElementData {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  linkTarget?: string;
  styleName?: string;
  fontName?: any;
  fontSize?: number;
  midX: number;
  midY: number;
  index: number;
}

interface TagPlacement {
  direction: "top" | "right" | "bottom" | "left";
  x: number;
  y: number;
  width: number;
  height: number;
  stemX: number;
  stemY: number;
  element: ElementData;
  microShift?: { x: number; y: number };
  lengthExtension?: number;
}

interface FrameBounds {
  x: number;
  y: number;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
}

/**
 * Main function to build tags with improved placement algorithm
 */
export function buildTagsImproved(
  frame: any,
  start: string,
  tagDirection: string,
  instances: boolean,
  textElements: boolean,
  elementMaxWidth?: number,
  indexingScheme?: string
) {
  const minSizeProperty = frame.minWidth ? frame.minWidth : null;
  const tagElements = [];
  const tagComp = getToolComp(".DS anatomy tags");

  elementsCoordinatesAndDimensions.length = 0;
  findAllNodes(frame, instances, textElements);

  const indexes = buildIndexesFrame(frame);

  // Sort by elementX value (left to right)
  elementsCoordinatesAndDimensions.sort((a, b) => a[0] - b[0]);

  // Generate smart indexes based on element count and user preferences
  const elementCount = elementsCoordinatesAndDimensions.length;
  let indexingPreferences = {
    scheme: (indexingScheme || "alphabetic") as
      | "default"
      | "numeric"
      | "alphabetic"
      | "geometric"
      | "circled",
    startChar: start,
    avoidAmbiguous: true,
  };

  // Auto-determine optimal indexing scheme if not specified or set to default
  if (!indexingScheme || indexingScheme === "default") {
    if (elementCount <= 10) {
      indexingPreferences.scheme = "alphabetic"; // a-j is clearest for small sets
    } else if (elementCount <= 26) {
      indexingPreferences.scheme = "alphabetic"; // Full alphabet for medium sets
    } else if (elementCount <= 35) {
      indexingPreferences.scheme = "default"; // Mixed alphanumeric
    } else {
      indexingPreferences.scheme = "default"; // Full enhanced set with multi-character support
    }
  }

  const stringOfIndexes = generateSmartIndexes(
    elementCount,
    indexingPreferences
  );

  // Debug logging for indexing issues
  console.log("Indexing Debug:", {
    elementCount,
    scheme: indexingPreferences.scheme,
    generatedIndexes: stringOfIndexes,
    indexesLength: stringOfIndexes.length
  });

  // Sort by elementX value (left to right)
  elementsCoordinatesAndDimensions.sort((a, b) => a[0] - b[0]);

  // Transform raw data into structured element data
  const elements: ElementData[] = elementsCoordinatesAndDimensions.map(
    (element, index) => {
      const [
        elementX,
        elementY,
        elementWidth,
        elementHeight,
        elementName,
        linkTarget,
        elementStyleName,
        elementFontName,
        elementFontSize,
      ] = element;

      return {
        x: elementX,
        y: elementY,
        width: elementWidth,
        height: elementHeight,
        name: elementName,
        linkTarget,
        styleName: elementStyleName,
        fontName: elementFontName,
        fontSize: elementFontSize,
        midX: elementX + elementWidth / 2,
        midY: elementY + elementHeight / 2,
        index,
      };
    }
  );

  const frameBounds: FrameBounds = {
    x: frame.absoluteBoundingBox.x,
    y: frame.absoluteBoundingBox.y,
    width: frame.width,
    height: frame.height,
    centerX: frame.absoluteBoundingBox.x + frame.width / 2,
    centerY: frame.absoluteBoundingBox.y + frame.height / 2,
  };

  // Calculate optimal tag placements
  const tagPlacements = calculateOptimalTagPlacements(
    elements,
    frameBounds,
    tagDirection
  );

  // Create and position tags
  tagPlacements.forEach((placement, index) => {
    const tagIndex = stringOfIndexes[index] || `${index + 1}`; // Fallback to simple numbering
    if (!stringOfIndexes[index]) {
      console.warn(`Missing index for position ${index}, using fallback: ${tagIndex}`);
    }
    
    const tag = createAndPositionTag(
      placement,
      tagComp,
      tagIndex
    );
    tagElements.push(tag);

    // Create index label
    const indexWithLabel = createIndexLabel(
      placement.element,
      tagComp,
      tagIndex,
      indexes
    );
  });

  // Add additional frame information
  if (minSizeProperty)
    addMinSizeIndex(minSizeProperty, tagComp, indexes, frame);
  if (elementMaxWidth && elementMaxWidth > 0)
    addMaxWidth(frame, tagComp, indexes, elementMaxWidth);
  addBorderRadius(frame, tagComp, indexes);
  addEffectsInfo(frame, tagComp, indexes);
  addStrokeInfo(frame, tagComp, indexes);

  // Position indexes frame
  const tagBounds = computeMaximumBounds(tagElements);
  const yLimit =
    tagBounds[1].y > frame.absoluteBoundingBox.y + frame.height
      ? tagBounds[1].y
      : frame.absoluteBoundingBox.y + frame.height;
  indexes.y = yLimit + 52;

  tagElements.push(indexes);
  indexes.children.forEach((child) => {
    if (child.type === "INSTANCE") {
      makeLabelTextFlow(child);
    }
  });

  return tagElements;
}

/**
 * Calculate optimal tag placements for all elements
 */
function calculateOptimalTagPlacements(
  elements: ElementData[],
  frameBounds: FrameBounds,
  userTagDirection: string
): TagPlacement[] {
  const placements: TagPlacement[] = [];

  elements.forEach((element) => {
    const direction = determineOptimalDirection(
      element,
      frameBounds,
      userTagDirection
    );
    const placement = calculateTagPlacement(element, frameBounds, direction);
    placements.push(placement);
  });

  // Resolve collisions and overlaps
  return resolveCollisionsAndOverlaps(placements);
}

/**
 * Determine optimal direction for a tag based on element position and frame
 */
function determineOptimalDirection(
  element: ElementData,
  frameBounds: FrameBounds,
  userDirection: string
): "top" | "right" | "bottom" | "left" {
  if (userDirection !== "auto") {
    return userDirection as "top" | "right" | "bottom" | "left";
  }

  // Calculate distances to each side of the frame
  const distanceToLeft = element.midX - frameBounds.x;
  const distanceToRight = frameBounds.x + frameBounds.width - element.midX;
  const distanceToTop = element.midY - frameBounds.y;
  const distanceToBottom = frameBounds.y + frameBounds.height - element.midY;

  // Find the closest side
  const distances = {
    left: distanceToLeft,
    right: distanceToRight,
    top: distanceToTop,
    bottom: distanceToBottom,
  };

  const closestSide = Object.keys(distances).reduce((a, b) =>
    distances[a] < distances[b] ? a : b
  ) as "top" | "right" | "bottom" | "left";

  // Special cases for corner elements
  const isNearLeftEdge = distanceToLeft < frameBounds.width * 0.3;
  const isNearRightEdge = distanceToRight < frameBounds.width * 0.3;
  const isNearTopEdge = distanceToTop < frameBounds.height * 0.3;
  const isNearBottomEdge = distanceToBottom < frameBounds.height * 0.3;

  // Prioritize horizontal placement for elements near left/right edges
  if (isNearLeftEdge && !isNearTopEdge && !isNearBottomEdge) {
    return "left";
  }
  if (isNearRightEdge && !isNearTopEdge && !isNearBottomEdge) {
    return "right";
  }

  // Prioritize vertical placement for elements near top/bottom edges
  if (isNearTopEdge && !isNearLeftEdge && !isNearRightEdge) {
    return "top";
  }
  if (isNearBottomEdge && !isNearLeftEdge && !isNearRightEdge) {
    return "bottom";
  }

  return closestSide;
}

/**
 * Calculate tag placement dimensions and position
 */
function calculateTagPlacement(
  element: ElementData,
  frameBounds: FrameBounds,
  direction: "top" | "right" | "bottom" | "left"
): TagPlacement {
  const baseTagSize = 24;
  const extensionLength = 64;

  let tagX: number, tagY: number, tagWidth: number, tagHeight: number;
  let stemX: number, stemY: number;

  switch (direction) {
    case "top":
      tagHeight = Math.abs(element.y - frameBounds.y) + extensionLength;
      tagWidth = baseTagSize;
      tagX = element.midX - tagWidth / 2;
      tagY = element.y - tagHeight - TAG_DISTANCE_FROM_OBJECT;
      stemX = element.midX;
      stemY = element.y;
      break;

    case "right":
      tagWidth =
        Math.abs(
          frameBounds.x + frameBounds.width - (element.x + element.width)
        ) + extensionLength;
      tagHeight = baseTagSize;
      tagX = element.x + element.width + TAG_DISTANCE_FROM_OBJECT;
      tagY = element.midY - tagHeight / 2;
      stemX = element.x + element.width;
      stemY = element.midY;
      break;

    case "bottom":
      tagHeight =
        Math.abs(
          frameBounds.y + frameBounds.height - (element.y + element.height)
        ) + extensionLength;
      tagWidth = baseTagSize;
      tagX = element.midX - tagWidth / 2;
      tagY = element.y + element.height + TAG_DISTANCE_FROM_OBJECT;
      stemX = element.midX;
      stemY = element.y + element.height;
      break;

    case "left":
      tagWidth = Math.abs(element.x - frameBounds.x) + extensionLength;
      tagHeight = baseTagSize;
      tagX = element.x - tagWidth - TAG_DISTANCE_FROM_OBJECT;
      tagY = element.midY - tagHeight / 2;
      stemX = element.x;
      stemY = element.midY;
      break;
  }

  return {
    direction,
    x: tagX,
    y: tagY,
    width: tagWidth,
    height: tagHeight,
    stemX,
    stemY,
    element,
  };
}

/**
 * Resolve collisions and overlaps between tag placements
 */
function resolveCollisionsAndOverlaps(
  placements: TagPlacement[]
): TagPlacement[] {
  const resolvedPlacements = [...placements];

  // Group placements by direction for overlap detection
  const groupedByDirection = {
    top: resolvedPlacements.filter((p) => p.direction === "top"),
    right: resolvedPlacements.filter((p) => p.direction === "right"),
    bottom: resolvedPlacements.filter((p) => p.direction === "bottom"),
    left: resolvedPlacements.filter((p) => p.direction === "left"),
  };

  // Resolve overlaps within each direction group
  Object.keys(groupedByDirection).forEach((direction) => {
    const group = groupedByDirection[direction];
    if (group.length > 1) {
      resolveOverlapsInGroup(group as TagPlacement[]);
    }
  });

  // Check for stem crossings between different directions
  resolveStemCrossings(resolvedPlacements);

  return resolvedPlacements;
}

/**
 * Resolve overlaps within a group of tags with the same direction
 */
function resolveOverlapsInGroup(group: TagPlacement[]) {
  const isVertical =
    group[0].direction === "top" || group[0].direction === "bottom";

  if (isVertical) {
    // Sort by x position
    group.sort((a, b) => a.x - b.x);

    // Check for overlapping x positions
    for (let i = 1; i < group.length; i++) {
      const current = group[i];
      const previous = group[i - 1];

      if (Math.abs(current.x - previous.x) < current.width) {
        // Apply micro-shift
        const shiftDirection =
          current.element.midX > previous.element.midX ? 1 : -1;
        current.microShift = {
          x: TAG_MICRO_SHIFT * shiftDirection,
          y: 0,
        };
        current.x += current.microShift.x;

        // Extend tag length to maintain connection
        current.lengthExtension = TAG_LENGTH_EXTENSION;
        if (current.direction === "top") {
          current.height += current.lengthExtension;
          current.y -= current.lengthExtension;
        } else {
          current.height += current.lengthExtension;
        }
      }
    }
  } else {
    // Horizontal tags - sort by y position
    group.sort((a, b) => a.y - b.y);

    // Check for overlapping y positions
    for (let i = 1; i < group.length; i++) {
      const current = group[i];
      const previous = group[i - 1];

      if (Math.abs(current.y - previous.y) < current.height) {
        // Apply micro-shift
        const shiftDirection =
          current.element.midY > previous.element.midY ? 1 : -1;
        current.microShift = {
          x: 0,
          y: TAG_MICRO_SHIFT * shiftDirection,
        };
        current.y += current.microShift.y;

        // Extend tag length to maintain connection
        current.lengthExtension = TAG_LENGTH_EXTENSION;
        if (current.direction === "left") {
          current.width += current.lengthExtension;
          current.x -= current.lengthExtension;
        } else {
          current.width += current.lengthExtension;
        }
      }
    }
  }
}

/**
 * Resolve stem crossings between tags of different directions
 */
function resolveStemCrossings(placements: TagPlacement[]) {
  for (let i = 0; i < placements.length; i++) {
    for (let j = i + 1; j < placements.length; j++) {
      const placement1 = placements[i];
      const placement2 = placements[j];

      if (checkStemCrossing(placement1, placement2)) {
        // Try to resolve by adjusting the tag with more flexibility
        const moreFlexible = getMoreFlexibleTag(placement1, placement2);
        if (moreFlexible === placement1) {
          adjustTagToAvoidCrossing(placement1, placement2);
        } else {
          adjustTagToAvoidCrossing(placement2, placement1);
        }
      }
    }
  }
}

/**
 * Check if two tag stems cross each other
 */
function checkStemCrossing(
  placement1: TagPlacement,
  placement2: TagPlacement
): boolean {
  // Simplified crossing detection - check if stem paths intersect
  const stem1Start = { x: placement1.stemX, y: placement1.stemY };
  const stem1End = getTagConnectionPoint(placement1);
  const stem2Start = { x: placement2.stemX, y: placement2.stemY };
  const stem2End = getTagConnectionPoint(placement2);

  return linesIntersect(stem1Start, stem1End, stem2Start, stem2End);
}

/**
 * Get the connection point on the tag where the stem connects
 */
function getTagConnectionPoint(placement: TagPlacement): {
  x: number;
  y: number;
} {
  switch (placement.direction) {
    case "top":
      return {
        x: placement.x + placement.width / 2,
        y: placement.y + placement.height,
      };
    case "right":
      return { x: placement.x, y: placement.y + placement.height / 2 };
    case "bottom":
      return { x: placement.x + placement.width / 2, y: placement.y };
    case "left":
      return {
        x: placement.x + placement.width,
        y: placement.y + placement.height / 2,
      };
  }
}

/**
 * Check if two line segments intersect
 */
function linesIntersect(
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  p4: { x: number; y: number }
): boolean {
  const denom = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
  if (denom === 0) return false; // Lines are parallel

  const t =
    ((p1.x - p3.x) * (p3.y - p4.y) - (p1.y - p3.y) * (p3.x - p4.x)) / denom;
  const u =
    -((p1.x - p2.x) * (p1.y - p3.y) - (p1.y - p2.y) * (p1.x - p3.x)) / denom;

  return t >= 0 && t <= 1 && u >= 0 && u <= 1;
}

/**
 * Determine which tag has more flexibility for adjustment
 */
function getMoreFlexibleTag(
  placement1: TagPlacement,
  placement2: TagPlacement
): TagPlacement {
  // Tags closer to frame edges have less flexibility
  const flexibility1 = calculateTagFlexibility(placement1);
  const flexibility2 = calculateTagFlexibility(placement2);

  return flexibility1 > flexibility2 ? placement1 : placement2;
}

/**
 * Calculate how much flexibility a tag has for movement
 */
function calculateTagFlexibility(placement: TagPlacement): number {
  // Simple flexibility score based on distance from frame edges
  const element = placement.element;
  const frameEdgeDistances = [
    element.x, // distance to left
    element.y, // distance to top
    // Add more sophisticated calculation if needed
  ];

  return Math.min(...frameEdgeDistances);
}

/**
 * Adjust a tag position to avoid crossing with another tag
 */
function adjustTagToAvoidCrossing(
  toAdjust: TagPlacement,
  toAvoid: TagPlacement
) {
  // Simple adjustment: move the tag perpendicular to its direction
  const adjustment = COLLISION_THRESHOLD;

  if (toAdjust.direction === "top" || toAdjust.direction === "bottom") {
    // Move horizontally
    const moveRight = toAdjust.stemX < toAvoid.stemX;
    toAdjust.x += moveRight ? adjustment : -adjustment;
    toAdjust.microShift = toAdjust.microShift || { x: 0, y: 0 };
    toAdjust.microShift.x += moveRight ? adjustment : -adjustment;
  } else {
    // Move vertically
    const moveDown = toAdjust.stemY < toAvoid.stemY;
    toAdjust.y += moveDown ? adjustment : -adjustment;
    toAdjust.microShift = toAdjust.microShift || { x: 0, y: 0 };
    toAdjust.microShift.y += moveDown ? adjustment : -adjustment;
  }
}

/**
 * Create and position a tag based on the calculated placement
 */
function createAndPositionTag(
  placement: TagPlacement,
  tagComp: any,
  index: string
): any {
  const tag = getTagInstance(placement.direction, tagComp);
  figma.currentPage.appendChild(tag);

  // Resize and position the tag
  tag.resize(placement.width, placement.height);
  tag.x = placement.x;
  tag.y = placement.y;

  // Set the index text
  setTextProps(tag, "index", index);
  tag.name = `.tag`;

  return tag;
}

/**
 * Create index label for the tag
 */
function createIndexLabel(
  element: ElementData,
  tagComp: any,
  index: string,
  indexes: any
): any {
  const indexWithLabel = tagComp
    .findOne((node) => node.name === "type=text")
    .createInstance();
  indexes.appendChild(indexWithLabel);

  // Set up index row
  if (element.linkTarget) {
    addLink({ component: indexWithLabel, link: element.linkTarget });
    setTextProps(indexWithLabel, "link", "see documentation");
  } else {
    setTextProps(indexWithLabel, "link", "");
  }

  // Set component props
  setTextProps(indexWithLabel, "index", index);

  if (element.styleName) {
    setTextProps(
      indexWithLabel,
      "label",
      `${element.name}, ${element.styleName} (${element.fontName.family} ${element.fontName.style} - ${element.fontSize}px)`
    );
  } else {
    setTextProps(indexWithLabel, "label", element.name);
  }

  if (element.name === "Icon") {
    setTextProps(indexWithLabel, "label", `Icon - ${element.width}px`);
    setTextProps(indexWithLabel, "link", "");
  }

  indexWithLabel.name = `.${index}_${element.name}`;

  return indexWithLabel;
}

// Helper functions from original file (keeping them for compatibility)
function addMinSizeIndex(
  minSize: number,
  tagComp: any,
  indexes: any,
  frame: any
) {
  const indexWithLabel = tagComp
    .findOne((node) => node.name === "type=size")
    .createInstance();

  indexes.appendChild(indexWithLabel);
  setVariantProps(indexWithLabel, "type", "size");

  if (minSize) {
    setTextProps(indexWithLabel, "label", `Minimal width - ${minSize}px`);
  } else {
    setTextProps(indexWithLabel, "label", `Minimal width - Not determined`);
  }
}

function addMaxWidth(frame: any, tagComp: any, indexes: any, maxWidth: number) {
  if (maxWidth && maxWidth > 0) {
    const tag = tagComp
      .findOne((node) => node.name === "type=size")
      .createInstance();

    setTextProps(tag, "label", `Maximal width - ${maxWidth}px`);
    indexes.appendChild(tag);
  }
}

function addBorderRadius(frame: any, tagComp: any, indexes: any) {
  if (frame.cornerRadius !== 0) {
    const tag = tagComp.findOne((node) => node.name === "type=cornerRadius");
    if (frame.cornerRadius !== figma.mixed) {
      const indexInfo = tag.createInstance();
      indexInfo.name = ".corner-radius";
      const cornerRadius = frame.cornerRadius;
      setTextProps(indexInfo, "label", `Border radius - ${cornerRadius}px`);
      indexes.appendChild(indexInfo);
    } else if (frame.cornerRadius == figma.mixed) {
      const cornerIndexes = [
        { name: "Top left corner radius", value: frame.topLeftRadius },
        { name: "Top right corner radius", value: frame.topRightRadius },
        { name: "Bottom right corner radius", value: frame.bottomRightRadius },
        { name: "Bottom left corner radius", value: frame.bottomLeftRadius },
      ];

      cornerIndexes.forEach((corner) => {
        const indexInfo = tag.createInstance();
        setTextProps(indexInfo, "label", `${corner.name} - ${corner.value}px`);
        indexes.appendChild(indexInfo);
      });
    }
  }
}

function addEffectsInfo(frame: any, tagComp: any, indexes: any) {
  const effects = getEffects(frame);
  if (effects) {
    const tag = tagComp.findOne((node) => node.name === "type=info");
    const effectNames = Object.keys(effects);
    effectNames.forEach((effectName) => {
      const indexInfo = tag.createInstance();
      indexInfo.name = `.${effectName}`;
      setTextProps(indexInfo, "label", `${effects[effectName]}`);
      const indexLink = indexInfo.findOne((node) => node.name === "link");
      indexLink.visible = false;
      if (effectName === "innerShadow" || effectName === "dropShadow") {
        indexInfo.counterAxisAlignItems = "MIN";
        const indexText = indexInfo.findOne((node) => node.name === "Text");
        indexText.paragraphSpacing = 3;
      }
      indexes.appendChild(indexInfo);
    });
  }
}

function addStrokeInfo(frame: any, tagComp: any, indexes: any) {
  if (frame.strokes.length > 0) {
    const strokeAlign = frame.strokeAlign;
    let strokeWeight = "";

    if (frame.strokeWeight === figma.mixed) {
      const result = {
        "Left stroke": frame.strokeLeftWeight,
        "Right stroke": frame.strokeRightWeight,
        "Top stroke": frame.strokeTopWeight,
        "Bottom stroke": frame.strokeBottomWeight,
      };

      for (const res in result) {
        if (result[res] > 0) {
          const tag = tagComp
            .findOne((node) => node.name === "type=info")
            .createInstance();
          strokeWeight = result[res];
          setStrokeProps(tag, strokeWeight, strokeAlign, indexes, res);
        }
      }
    } else {
      const tag = tagComp
        .findOne((node) => node.name === "type=info")
        .createInstance();
      strokeWeight = frame.strokeWeight;
      setStrokeProps(tag, strokeWeight, strokeAlign, indexes, "Stroke");
    }
  }
}

function setStrokeProps(
  tag: any,
  strokeWeight: string,
  strokeAlign: any,
  indexes: any,
  strokeKind: string
) {
  setTextProps(
    tag,
    "label",
    `${strokeKind} - ${strokeWeight}px, ${strokeAlign}`
  );
  const indexLink = tag.findOne((element) => element.name === "link");
  indexLink.visible = false;
  indexes.appendChild(tag);
}
