// @ts-nocheck
/**
 * Modern Internal Tools Management System
 *
 * This replaces the old cumbersome system with a modern, reliable approach:
 * - Atomic operations with proper error handling
 * - Incremental updates instead of full rebuilds
 * - Version management and dependency resolution
 * - Automatic cleanup and recovery
 * - Better user feedback and logging
 */

import {
  improvedInternalToolsManager,
  getToolCompImproved,
} from "./improvedInternalToolsManager";
import {
  INTERNAL_TOOLS_REGISTRY,
  getRequiredComponents,
  getUpdatePlan,
  generateCurrentManifest,
  isRegistryCompatible,
} from "./toolsRegistry";
import {
  INTERNAL_TOOLS_PAGE,
  PLUGIN_VERSION,
} from "../../plugin-constants/constants";

/**
 * Main entry point for internal tools management
 * This replaces the old internalToolsCheckAndUpdate function
 */
export async function modernInternalToolsManager(options = {}) {
  const {
    mode = "auto", // 'auto', 'force', 'check-only'
    verbose = false,
    createBackup = true,
  } = options;

  try {
    // Check registry compatibility first
    if (!isRegistryCompatible(PLUGIN_VERSION)) {
      throw new Error(
        `Tools registry version ${INTERNAL_TOOLS_REGISTRY.version} is not compatible with plugin version ${PLUGIN_VERSION}`
      );
    }

    const result = await improvedInternalToolsManager({
      forceUpdate: mode === "force",
      createBackup,
      cleanOrphaned: true,
      validateIntegrity: true,
    });

    if (verbose) {
      console.log("Internal tools management result:", result);
    }

    // Provide user feedback
    if (result.success) {
      switch (result.action) {
        case "no_update_needed":
          if (verbose) figma.notify("Internal tools are up to date");
          break;
        case "created":
          figma.notify("Internal tools page created successfully");
          break;
        case "updated":
          figma.notify("Internal tools updated successfully");
          break;
      }
    } else {
      figma.notify("Internal tools update failed. Please try manual update.", {
        error: true,
      });
    }

    return result;
  } catch (error) {
    console.error("Modern internal tools manager failed:", error);
    figma.notify(`Internal tools error: ${error.message}`, { error: true });
    return { success: false, error: error.message };
  }
}

/**
 * Improved component getter with auto-recovery and better error handling
 */
export function getInternalComponent(name: string) {
  try {
    const component = getToolCompImproved(name);

    if (!component) {
      // Log missing component for debugging
      console.warn(`Component ${name} not found in internal tools`);

      // Check if it's a known component
      const definition = INTERNAL_TOOLS_REGISTRY.components.find(
        (c) => c.name === name
      );
      if (definition && definition.required) {
        // This is a critical component, attempt immediate recovery
        modernInternalToolsManager({ mode: "force", verbose: false }).then(
          (result) => {
            if (result.success) {
              figma.notify(`Recovered missing component: ${name}`);
            }
          }
        );
      }
    }

    return component;
  } catch (error) {
    console.error(`Error getting component ${name}:`, error);
    return null;
  }
}

/**
 * Check internal tools health and provide detailed status
 */
export async function checkInternalToolsHealth() {
  const toolsPage = figma.root.findChild(
    (node) => node.name === INTERNAL_TOOLS_PAGE
  ) as PageNode;

  if (!toolsPage) {
    return {
      status: "missing",
      message: "Internal tools page does not exist",
      recommendations: ["Create internal tools page"],
    };
  }

  const currentManifest = generateCurrentManifest(toolsPage);
  const updatePlan = getUpdatePlan(currentManifest.components);
  const requiredComponents = getRequiredComponents();

  // Check for missing required components
  const missingRequired = requiredComponents.filter(
    (req) => !currentManifest.components.find((curr) => curr.name === req.name)
  );

  const issues = [];
  const recommendations = [];

  if (missingRequired.length > 0) {
    issues.push(`Missing ${missingRequired.length} required component(s)`);
    recommendations.push("Update internal tools to add missing components");
  }

  if (updatePlan.toUpdate.length > 0) {
    issues.push(`${updatePlan.toUpdate.length} component(s) need updating`);
    recommendations.push("Update internal tools to latest versions");
  }

  if (updatePlan.toRemove.length > 0) {
    issues.push(`${updatePlan.toRemove.length} obsolete component(s) found`);
    recommendations.push("Clean up obsolete components");
  }

  const status =
    issues.length === 0
      ? "healthy"
      : missingRequired.length > 0
      ? "critical"
      : "warning";

  return {
    status,
    version: currentManifest.version,
    lastUpdated: currentManifest.lastUpdated,
    issues,
    recommendations,
    updatePlan,
    componentCount: currentManifest.components.length,
    requiredComponentsOk: missingRequired.length === 0,
  };
}

/**
 * Generate detailed health report for debugging
 */
export async function generateHealthReport() {
  const health = await checkInternalToolsHealth();
  const toolsPage = figma.root.findChild(
    (node) => node.name === INTERNAL_TOOLS_PAGE
  ) as PageNode;

  const report = {
    timestamp: new Date().toISOString(),
    pluginVersion: PLUGIN_VERSION,
    registryVersion: INTERNAL_TOOLS_REGISTRY.version,
    health,
    componentsFound: toolsPage
      ? toolsPage
          .findAllWithCriteria({
            types: ["COMPONENT", "COMPONENT_SET"],
          })
          .filter((node) => node.parent?.type !== "COMPONENT_SET")
          .map((c) => ({
            name: c.name,
            type: c.type,
            id: c.id,
          }))
      : [],
    orphanedPages: figma.root.children
      .filter(
        (page) =>
          page.name.includes("working") ||
          page.name.includes("BACKUP_TOOLS_") ||
          page.name.includes("WORKING_TOOLS_")
      )
      .map((p) => p.name),
  };

  console.log("Internal Tools Health Report:", report);
  return report;
}

/**
 * Manual recovery function for when things go wrong
 */
export async function manualRecovery(options = {}) {
  const {
    forceCleanup = false,
    forceRebuild = false,
    removeOrphaned = true,
  } = options;

  figma.notify("Starting manual recovery...");

  try {
    if (removeOrphaned) {
      // Clean up orphaned pages
      const orphanedPages = figma.root.children.filter(
        (page) =>
          page.name.includes("working") ||
          page.name.includes("BACKUP_TOOLS_") ||
          page.name.includes("WORKING_TOOLS_")
      );

      for (const page of orphanedPages) {
        page.remove();
        console.log(`Removed orphaned page: ${page.name}`);
      }
    }

    if (forceCleanup) {
      // Remove existing tools page
      const existingPage = figma.root.findChild(
        (node) => node.name === INTERNAL_TOOLS_PAGE
      );
      if (existingPage) {
        existingPage.remove();
        console.log("Removed existing tools page");
      }
    }

    // Force rebuild
    const result = await modernInternalToolsManager({
      mode: "force",
      verbose: true,
      createBackup: !forceCleanup,
    });

    if (result.success) {
      figma.notify("Manual recovery completed successfully");
    } else {
      figma.notify("Manual recovery failed", { error: true });
    }

    return result;
  } catch (error) {
    console.error("Manual recovery failed:", error);
    figma.notify(`Recovery failed: ${error.message}`, { error: true });
    return { success: false, error: error.message };
  }
}

/**
 * Export functions for use in other parts of the plugin
 */
export {
  // Main functions
  modernInternalToolsManager as internalToolsManager,
  getInternalComponent as getToolComp,

  // Health and diagnostics
  checkInternalToolsHealth,
  generateHealthReport,

  // Recovery
  manualRecovery,

  // Legacy compatibility
  modernInternalToolsManager as internalToolsCheckAndUpdate,
};

// Default export for drop-in replacement
export default modernInternalToolsManager;
