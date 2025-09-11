# Improved Tag Placement Algorithm

## Overview

The new tag placement algorithm addresses the issues in the current implementation by implementing intelligent positioning rules that avoid overlaps, minimize stem crossings, and ensure optimal tag placement based on element proximity to frame edges.

## Key Improvements

### 1. Proximity-Based Placement

- **Rule**: Elements closer to a given side of the frame have tags on the same side
- **Implementation**: Calculate distances to all frame edges and choose the closest side
- **Special handling**: Corner elements get priority placement to avoid crowding

### 2. Collision Detection and Avoidance

- **Stem Crossing Prevention**: Detect when tag stems would cross each other and adjust positions
- **Overlap Resolution**: When tags have similar positions, apply micro-shifts and length extensions
- **Flexibility Scoring**: Determine which tags have more room for adjustment

### 3. Micro-Positioning for Overlaps

- **Micro-shifts**: 20px adjustments when tags overlap
- **Length Extensions**: 15px additional length to maintain visual connection
- **Smart Direction**: Shifts are applied in the direction that maintains element connection

## Algorithm Structure

### Core Functions

1. **`buildTagsImproved()`**: Main entry point that orchestrates the improved placement
2. **`calculateOptimalTagPlacements()`**: Determines the best position for each tag
3. **`determineOptimalDirection()`**: Chooses tag direction based on element proximity to frame edges
4. **`resolveCollisionsAndOverlaps()`**: Handles tag conflicts and overlaps
5. **`resolveStemCrossings()`**: Prevents tag stems from crossing each other

### Data Structures

- **`ElementData`**: Structured data for each tagged element
- **`TagPlacement`**: Complete positioning information for each tag
- **`FrameBounds`**: Frame dimensions and center points for calculations

### Constants

- `TAG_DISTANCE_FROM_OBJECT`: 2px - Distance between tag and element
- `TAG_MICRO_SHIFT`: 20px - Shift amount for overlapping tags
- `TAG_LENGTH_EXTENSION`: 15px - Additional length for shifted tags
- `COLLISION_THRESHOLD`: 30px - Minimum distance between tag stems

## Implementation Details

### Direction Selection Logic

```typescript
// Calculate distances to each frame edge
const distances = {
  left: element.midX - frameBounds.x,
  right: frameBounds.x + frameBounds.width - element.midX,
  top: element.midY - frameBounds.y,
  bottom: frameBounds.y + frameBounds.height - element.midY,
};

// Choose the closest side with special handling for edges
```

### Overlap Resolution

```typescript
// For vertical tags (top/bottom)
if (Math.abs(current.x - previous.x) < current.width) {
  // Apply horizontal micro-shift
  const shiftDirection = current.element.midX > previous.element.midX ? 1 : -1;
  current.microShift = { x: TAG_MICRO_SHIFT * shiftDirection, y: 0 };
  // Extend tag length to maintain connection
  current.lengthExtension = TAG_LENGTH_EXTENSION;
}
```

### Stem Crossing Detection

```typescript
function checkStemCrossing(placement1, placement2) {
  // Get stem start and end points
  const stem1Start = { x: placement1.stemX, y: placement1.stemY };
  const stem1End = getTagConnectionPoint(placement1);

  // Check if line segments intersect
  return linesIntersect(stem1Start, stem1End, stem2Start, stem2End);
}
```

## Benefits

1. **Improved Visual Clarity**: Tags are positioned optimally based on element location
2. **No Overlaps**: Micro-shifts ensure tags don't cover each other
3. **Clear Connections**: Extended tag lengths maintain visual connection to elements
4. **Reduced Clutter**: Intelligent placement minimizes visual conflicts
5. **Consistent Behavior**: Predictable tag placement based on clear rules

## Usage

The improved algorithm is automatically used when calling `buildTags()`. The original implementation is preserved in the same file as legacy functions for reference.

```typescript
// Usage remains the same
const tagElements = buildTags(
  frame,
  start,
  tagDirection,
  instances,
  textElements,
  elementMaxWidth
);
```

## Configuration

The algorithm can be fine-tuned by adjusting the constants at the top of `improvedTagPlacement.ts`:

- Increase `TAG_MICRO_SHIFT` for larger shifts when tags overlap
- Adjust `TAG_LENGTH_EXTENSION` to change how much tags extend when shifted
- Modify `COLLISION_THRESHOLD` to change sensitivity to stem crossings

## File Structure

- **`improvedTagPlacement.ts`**: Complete improved algorithm implementation
- **`buildTags.ts`**: Updated to use the new algorithm, keeps legacy functions for reference
- All other files remain unchanged, ensuring compatibility
