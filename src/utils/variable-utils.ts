/**
 * Utility functions for working with Figma variables in the plugin
 */

/**
 * Finds a variable that is directly bound to a specific property of a Figma node
 * @param node - The Figma node to check for bound variables
 * @param property - The property name (e.g., "paddingLeft", "itemSpacing")
 * @returns The variable name if found, null otherwise
 */
export function findBoundVariable(
  node: SceneNode,
  property: string
): string | null {
  try {
    // Check if the node has variable bindings
    if ("boundVariables" in node && node.boundVariables) {
      const boundVars = node.boundVariables as any;

      // Check if the specific property has a bound variable
      if (boundVars[property]) {
        const alias = boundVars[property];
        const aliases = Array.isArray(alias) ? alias : [alias];

        for (const a of aliases) {
          const variable = figma.variables.getVariableById(a.id);
          if (variable) {
            return variable.name;
          }
        }
      }
    }

    return null;
  } catch (error) {
    console.error("Error finding bound variable:", error);
    return null;
  }
}

/**
 * Finds a variable by its numerical value as a fallback when no bound variable is found
 * @param pixelValue - The numerical value to search for
 * @param tolerance - The tolerance for matching values (default: 0.1)
 * @returns The variable name if found, null otherwise
 */
export function findClosestVariable(
  pixelValue: number,
  tolerance: number = 0.1
): string | null {
  try {
    // Get all local variables
    const localVariables = figma.variables.getLocalVariables();

    // Filter for numeric variables that could represent sizes
    const numericVariables = localVariables.filter(
      (variable) =>
        variable.resolvedType === "FLOAT" &&
        (variable.name.toLowerCase().includes("size") ||
          variable.name.toLowerCase().includes("spacing") ||
          variable.name.toLowerCase().includes("width") ||
          variable.name.toLowerCase().includes("height") ||
          variable.name.toLowerCase().includes("gap") ||
          variable.name.toLowerCase().includes("margin") ||
          variable.name.toLowerCase().includes("padding") ||
          variable.name.toLowerCase().includes("space") ||
          variable.name.toLowerCase().includes("indent") ||
          variable.name.toLowerCase().includes("offset") ||
          variable.name.toLowerCase().includes("border") ||
          variable.name.toLowerCase().includes("radius"))
    );

    let closestVariable = null;
    let closestDistance = Infinity;

    for (const variable of numericVariables) {
      // Get the default value for the variable
      const defaultModeId = Object.keys(variable.valuesByMode)[0];
      const value = variable.valuesByMode[defaultModeId];

      if (typeof value === "number") {
        const distance = Math.abs(value - pixelValue);
        if (distance <= tolerance && distance < closestDistance) {
          closestDistance = distance;
          closestVariable = variable;
        }
      }
    }

    return closestVariable ? closestVariable.name : null;
  } catch (error) {
    console.error("Error finding closest variable:", error);
    return null;
  }
}
