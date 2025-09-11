// @ts-nocheck
/**
 * Internal Tools Configuration and Registry
 *
 * This file centralizes the definition of all internal tools, their versions,
 * and dependencies. This makes it easier to manage updates and ensure consistency.
 */

export interface ToolComponent {
  name: string;
  type: "COMPONENT" | "COMPONENT_SET";
  builder: () => ComponentNode | ComponentSetNode;
  version: string;
  dependencies?: string[];
  required: boolean;
  description: string;
}

export interface ToolsManifest {
  version: string;
  components: ToolComponent[];
  lastUpdated: string;
}

/**
 * Registry of all internal tool components
 */
export const INTERNAL_TOOLS_REGISTRY: ToolsManifest = {
  version: "1.0.8", // Increment this when tools are updated
  lastUpdated: "2025-09-11",
  components: [
    {
      name: ".DS anatomy tags",
      type: "COMPONENT_SET",
      builder: () => import("./buildTagComponent").then((m) => m.default()),
      version: "1.2.0",
      required: true,
      description: "Tag components for element labeling",
    },
    {
      name: ".DS-size-marker",
      type: "COMPONENT_SET",
      builder: () => import("./createNewSizeMarker").then((m) => m.default()),
      version: "1.1.0",
      required: true,
      description: "Size measurement markers",
    },
    {
      name: ".DS-spacing-marker",
      type: "COMPONENT_SET",
      builder: () =>
        import("./createNewSpacingMarker").then((m) => m.default()),
      version: "1.1.0",
      required: true,
      description: "Spacing measurement markers",
    },
    {
      name: ".DS status component",
      type: "COMPONENT",
      builder: () => import("./statusComponent").then((m) => m.default()),
      version: "1.0.5",
      required: true,
      description: "Status indicators for components",
    },
    {
      name: ".DS-color-chip",
      type: "COMPONENT",
      builder: () => import("./buildColorChip").then((m) => m.default),
      version: "1.0.3",
      required: false,
      description: "Color palette chips",
    },
    {
      name: ".DS-title-component",
      type: "COMPONENT_SET",
      builder: () => import("./titleStyleComponents").then((m) => m.default),
      version: "1.0.2",
      required: false,
      description: "Title and heading styles",
    },
    {
      name: ".DS-external-link",
      type: "COMPONENT",
      builder: () => import("./buildExternalLinkComp").then((m) => m.default),
      version: "1.0.1",
      required: false,
      description: "External link component",
    },
    {
      name: ".DS-variant-placeholder",
      type: "COMPONENT",
      builder: () => import("./buildVariantPlaceholder").then((m) => m.default),
      version: "1.0.1",
      required: false,
      description: "Placeholder for missing variants",
    },
    {
      name: ".DS-divider",
      type: "COMPONENT_SET",
      builder: () => import("./buildDivider").then((m) => m.default),
      version: "1.0.0",
      required: false,
      description: "Divider elements",
    },
    {
      name: ".DS-do-dont",
      type: "COMPONENT_SET",
      builder: () =>
        import("./createDoComponent").then((m) => m.createDoAndDontComponent),
      version: "1.0.0",
      required: false,
      description: "Do and don't guidance components",
    },
    {
      name: ".DS-release-notes",
      type: "COMPONENT",
      builder: () => import("./releaseNotes").then((m) => m.default),
      version: "1.0.0",
      required: false,
      description: "Release notes component",
    },
    {
      name: ".DS-note-row",
      type: "COMPONENT",
      builder: () => import("./releaseNotesRow").then((m) => m.default),
      version: "1.0.0",
      required: false,
      description: "Individual note row component",
    },
  ],
};

/**
 * Get component definition by name
 */
export function getComponentDefinition(
  name: string
): ToolComponent | undefined {
  return INTERNAL_TOOLS_REGISTRY.components.find((comp) => comp.name === name);
}

/**
 * Get all required components
 */
export function getRequiredComponents(): ToolComponent[] {
  return INTERNAL_TOOLS_REGISTRY.components.filter((comp) => comp.required);
}

/**
 * Get components that depend on a given component
 */
export function getDependentComponents(componentName: string): ToolComponent[] {
  return INTERNAL_TOOLS_REGISTRY.components.filter((comp) =>
    comp.dependencies?.includes(componentName)
  );
}

/**
 * Validate component dependencies
 */
export function validateDependencies(components: ToolComponent[]): {
  valid: boolean;
  missing: string[];
  circular: string[];
} {
  const componentNames = components.map((c) => c.name);
  const missing: string[] = [];
  const circular: string[] = [];

  for (const component of components) {
    if (component.dependencies) {
      for (const dep of component.dependencies) {
        if (!componentNames.includes(dep)) {
          missing.push(`${component.name} depends on missing ${dep}`);
        }
      }
    }
  }

  // TODO: Add circular dependency detection

  return {
    valid: missing.length === 0 && circular.length === 0,
    missing,
    circular,
  };
}

/**
 * Get update plan for outdated components
 */
export function getUpdatePlan(
  currentComponents: { name: string; version?: string }[]
): {
  toUpdate: ToolComponent[];
  toAdd: ToolComponent[];
  toRemove: string[];
} {
  const currentNames = currentComponents.map((c) => c.name);
  const registryNames = INTERNAL_TOOLS_REGISTRY.components.map((c) => c.name);

  const toAdd = INTERNAL_TOOLS_REGISTRY.components.filter(
    (comp) => !currentNames.includes(comp.name)
  );

  const toUpdate = INTERNAL_TOOLS_REGISTRY.components.filter((comp) => {
    const current = currentComponents.find((c) => c.name === comp.name);
    return current && current.version !== comp.version;
  });

  const toRemove = currentNames.filter(
    (name) => !registryNames.includes(name) && name.startsWith(".DS")
  );

  return { toUpdate, toAdd, toRemove };
}

/**
 * Check if tools registry is compatible with current plugin version
 */
export function isRegistryCompatible(pluginVersion: string): boolean {
  // Simple semver comparison - in real implementation you'd use a proper semver library
  const [regMajor, regMinor] = INTERNAL_TOOLS_REGISTRY.version
    .split(".")
    .map(Number);
  const [plugMajor, plugMinor] = pluginVersion.split(".").map(Number);

  // Compatible if major versions match and registry minor <= plugin minor
  return regMajor === plugMajor && regMinor <= plugMinor;
}

/**
 * Generate tools manifest for current state
 */
export function generateCurrentManifest(toolsPage: PageNode): ToolsManifest {
  const components: ToolComponent[] = [];

  const foundComponents = toolsPage
    .findAllWithCriteria({
      types: ["COMPONENT", "COMPONENT_SET"],
    })
    .filter((node) => node.parent?.type !== "COMPONENT_SET");

  for (const component of foundComponents) {
    const definition = getComponentDefinition(component.name);
    components.push({
      name: component.name,
      type: component.type as "COMPONENT" | "COMPONENT_SET",
      builder: definition?.builder || (() => component),
      version: definition?.version || "unknown",
      required: definition?.required || false,
      description: definition?.description || "No description available",
    });
  }

  return {
    version: INTERNAL_TOOLS_REGISTRY.version,
    lastUpdated: new Date().toISOString().split("T")[0],
    components,
  };
}

/**
 * Export version for compatibility checking
 */
export const TOOLS_REGISTRY_VERSION = INTERNAL_TOOLS_REGISTRY.version;
