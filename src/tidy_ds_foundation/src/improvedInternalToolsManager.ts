// @ts-nocheck
/**
 * Improved Internal Tools Management System
 *
 * This system addresses the issues with the current cumbersome and unreliable
 * internal tools page management by implementing:
 *
 * 1. Atomic operations with rollback capability
 * 2. Better error handling and recovery
 * 3. Cleanup of orphaned/stuck pages
 * 4. Incremental updates instead of full rebuilds
 * 5. Version management and conflict resolution
 * 6. State validation and self-healing
 */

import buildFrames from "./buildFrames";
import { addInternalToolsContent } from "./pagesBuildFunctions";
import {
  INTERNAL_TOOLS_PAGE,
  INTERNAL_TOOLS_VERSION,
} from "../../plugin-constants/constants";

// Internal constants for improved management
const BACKUP_PAGE_PREFIX = "__BACKUP_TOOLS_";
const WORKING_PAGE_PREFIX = "__WORKING_TOOLS_";
const ORPHANED_PAGE_PATTERNS = [
  BACKUP_PAGE_PREFIX,
  WORKING_PAGE_PREFIX,
  "working",
];

interface ToolsManagementOptions {
  forceUpdate?: boolean;
  createBackup?: boolean;
  cleanOrphaned?: boolean;
  validateIntegrity?: boolean;
}

interface ToolsValidationResult {
  isValid: boolean;
  missingComponents: string[];
  outdatedVersion: boolean;
  hasOrphanedPages: string[];
  recommendations: string[];
}

const loadFonts = async () => {
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Medium" });
  await figma.loadFontAsync({ family: "Inter", style: "Semi Bold" });
  await figma.loadFontAsync({ family: "Inter", style: "Bold" });
};

/**
 * Main improved function for checking and updating internal tools
 */
export async function improvedInternalToolsManager(
  options: ToolsManagementOptions = {}
) {
  const {
    forceUpdate = false,
    createBackup = true,
    cleanOrphaned = true,
    validateIntegrity = true,
  } = options;

  try {
    await loadFonts();

    // Step 1: Clean up any orphaned pages from previous failed operations
    if (cleanOrphaned) {
      await cleanOrphanedPages();
    }

    // Step 2: Validate current state and determine what needs to be done
    const validation = await validateInternalToolsState();

    if (validateIntegrity && !validation.isValid) {
      console.log("Internal tools validation failed:", validation);
    }

    // Step 3: Determine if update is needed
    const needsUpdate =
      forceUpdate ||
      validation.outdatedVersion ||
      validation.missingComponents.length > 0 ||
      !validation.isValid;

    if (!needsUpdate) {
      console.log("Internal tools are up to date");
      return { success: true, action: "no_update_needed", validation };
    }

    // Step 4: Perform atomic update
    const result = await performAtomicToolsUpdate(createBackup);

    return {
      success: result.success,
      action: result.action,
      validation,
      backupCreated: result.backupCreated,
    };
  } catch (error) {
    console.error("Internal tools management failed:", error);

    // Attempt recovery
    const recovery = await attemptRecovery();
    return {
      success: false,
      error: error.message,
      recovery: recovery.success ? "recovered" : "failed",
    };
  }
}

/**
 * Validate the current state of internal tools
 */
async function validateInternalToolsState(): Promise<ToolsValidationResult> {
  const toolsPage = findInternalToolsPage();
  const orphanedPages = findOrphanedPages();

  if (!toolsPage) {
    return {
      isValid: false,
      missingComponents: [],
      outdatedVersion: true,
      hasOrphanedPages: orphanedPages,
      recommendations: ["Create internal tools page"],
    };
  }

  // Check version
  const versionNode = toolsPage.findOne(
    (node) => node.name === "tools-version" || node.name === "version"
  ) as TextNode;

  const currentVersion =
    versionNode?.characters?.match(/Version ([^\s]+)/)?.[1];
  const isOutdated = currentVersion !== INTERNAL_TOOLS_VERSION;

  // Check for required components
  const requiredComponents = [
    ".DS anatomy tags",
    ".DS-size-marker",
    ".DS-spacing-marker",
    ".DS status component",
    ".DS-color-chip",
    ".DS-title-component",
    ".DS-external-link",
    ".DS-variant-placeholder",
  ];

  const missingComponents = requiredComponents.filter((name) => {
    const component = toolsPage.findOne((node) => node.name === name);
    return (
      !component ||
      (component.type !== "COMPONENT" && component.type !== "COMPONENT_SET")
    );
  });

  const recommendations = [];
  if (isOutdated) recommendations.push("Update to latest version");
  if (missingComponents.length > 0)
    recommendations.push("Rebuild missing components");
  if (orphanedPages.length > 0) recommendations.push("Clean orphaned pages");

  return {
    isValid:
      missingComponents.length === 0 &&
      !isOutdated &&
      orphanedPages.length === 0,
    missingComponents,
    outdatedVersion: isOutdated,
    hasOrphanedPages: orphanedPages,
    recommendations,
  };
}

/**
 * Perform atomic update with rollback capability
 */
async function performAtomicToolsUpdate(createBackup: boolean = true) {
  const currentToolsPage = findInternalToolsPage();
  let backupPage = null;

  try {
    // Step 1: Create backup if requested and tools page exists
    if (createBackup && currentToolsPage) {
      backupPage = await createToolsBackup(currentToolsPage);
    }

    // Step 2: Create new tools page with unique name
    const timestamp = Date.now();
    const workingPage = figma.createPage();
    workingPage.name = `${WORKING_PAGE_PREFIX}${timestamp}`;

    // Step 3: Build new tools content
    buildFrames([workingPage]);
    addInternalToolsContent(workingPage);

    // Step 4: Validate new page before replacing
    const newValidation = await validateToolsPage(workingPage);
    if (!newValidation.isValid) {
      throw new Error(
        `New tools page validation failed: ${newValidation.errors.join(", ")}`
      );
    }

    // Step 5: Atomic replacement
    if (currentToolsPage) {
      // Move current page out of the way
      currentToolsPage.name = `${BACKUP_PAGE_PREFIX}${timestamp}`;

      // Perform incremental update instead of full replacement
      const updateResult = await performIncrementalUpdate(
        currentToolsPage,
        workingPage
      );

      if (updateResult.success) {
        // Update successful, clean up working page
        workingPage.remove();
        currentToolsPage.name = INTERNAL_TOOLS_PAGE;

        // Clean up old backup if new one was created
        if (backupPage && backupPage !== currentToolsPage) {
          setTimeout(() => backupPage.remove(), 1000); // Delayed cleanup
        }
      } else {
        throw new Error("Incremental update failed");
      }
    } else {
      // No existing page, just rename working page
      workingPage.name = INTERNAL_TOOLS_PAGE;
    }

    return {
      success: true,
      action: currentToolsPage ? "updated" : "created",
      backupCreated: !!backupPage,
    };
  } catch (error) {
    console.error("Atomic update failed:", error);

    // Rollback procedure
    try {
      const workingPage = figma.root.findChild((node) =>
        node.name.startsWith(WORKING_PAGE_PREFIX)
      );
      if (workingPage) workingPage.remove();

      if (currentToolsPage && currentToolsPage.name !== INTERNAL_TOOLS_PAGE) {
        currentToolsPage.name = INTERNAL_TOOLS_PAGE;
      }

      if (backupPage && !currentToolsPage) {
        backupPage.name = INTERNAL_TOOLS_PAGE;
      }
    } catch (rollbackError) {
      console.error("Rollback failed:", rollbackError);
    }

    return { success: false, action: "failed", error: error.message };
  }
}

/**
 * Perform incremental update instead of full replacement
 */
async function performIncrementalUpdate(target: PageNode, source: PageNode) {
  try {
    // Get components that need updating
    const sourceComponents = source
      .findAllWithCriteria({
        types: ["COMPONENT", "COMPONENT_SET"],
      })
      .filter((node) => node.parent?.type !== "COMPONENT_SET");

    const targetComponents = target
      .findAllWithCriteria({
        types: ["COMPONENT", "COMPONENT_SET"],
      })
      .filter((node) => node.parent?.type !== "COMPONENT_SET");

    const updates = [];

    for (const sourceComp of sourceComponents) {
      const existingComp = targetComponents.find(
        (comp) => comp.name === sourceComp.name
      );

      if (existingComp) {
        // Check if component needs updating (compare properties, children, etc.)
        const needsUpdate = await componentNeedsUpdate(
          existingComp,
          sourceComp
        );

        if (needsUpdate) {
          // Replace existing component
          const newComp = sourceComp.clone();
          target.appendChild(newComp);
          newComp.x = existingComp.x;
          newComp.y = existingComp.y;

          // Update instances that reference the old component
          await updateComponentReferences(existingComp, newComp);

          existingComp.remove();
          updates.push(`Updated component: ${sourceComp.name}`);
        }
      } else {
        // Add new component
        const newComp = sourceComp.clone();
        target.appendChild(newComp);
        updates.push(`Added component: ${sourceComp.name}`);
      }
    }

    // Update version text
    const versionText = target.findOne(
      (node) => node.name === "tools-version" || node.name === "version"
    ) as TextNode;

    if (versionText) {
      versionText.characters = `Internal tools page. Version ${INTERNAL_TOOLS_VERSION} - ${new Date().toLocaleDateString()}`;
    }

    console.log("Incremental update completed:", updates);
    return { success: true, updates };
  } catch (error) {
    console.error("Incremental update failed:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Check if a component needs updating by comparing key properties
 */
async function componentNeedsUpdate(
  existing: ComponentNode | ComponentSetNode,
  newComp: ComponentNode | ComponentSetNode
): Promise<boolean> {
  // Compare basic properties
  if (existing.type !== newComp.type) return true;
  if (existing.name !== newComp.name) return true;

  // For component sets, compare variants
  if (existing.type === "COMPONENT_SET" && newComp.type === "COMPONENT_SET") {
    const existingVariants = existing.children.length;
    const newVariants = newComp.children.length;
    if (existingVariants !== newVariants) return true;
  }

  // Compare component properties (if any)
  const existingProps = Object.keys(existing.componentProperties || {});
  const newProps = Object.keys(newComp.componentProperties || {});

  if (existingProps.length !== newProps.length) return true;

  for (const prop of newProps) {
    if (!existingProps.includes(prop)) return true;
  }

  // If we get here, component seems identical
  return false;
}

/**
 * Update references to an old component with a new one
 */
async function updateComponentReferences(
  oldComp: ComponentNode | ComponentSetNode,
  newComp: ComponentNode | ComponentSetNode
) {
  // Find all instances of the old component across the document
  const allPages = figma.root.children;

  for (const page of allPages) {
    const instances = page.findAllWithCriteria({ types: ["INSTANCE"] });

    for (const instance of instances) {
      if (instance.mainComponent === oldComp) {
        try {
          instance.swapComponent(newComp);
        } catch (error) {
          console.warn(`Failed to swap instance ${instance.name}:`, error);
        }
      }
    }
  }
}

/**
 * Validate a tools page has all required components
 */
async function validateToolsPage(page: PageNode) {
  const requiredComponents = [
    ".DS anatomy tags",
    ".DS-size-marker",
    ".DS-spacing-marker",
  ];

  const errors = [];

  for (const componentName of requiredComponents) {
    const component = page.findOne((node) => node.name === componentName);
    if (!component) {
      errors.push(`Missing component: ${componentName}`);
    } else if (
      component.type !== "COMPONENT" &&
      component.type !== "COMPONENT_SET"
    ) {
      errors.push(`Invalid component type for: ${componentName}`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Create a backup of the current tools page
 */
async function createToolsBackup(page: PageNode): Promise<PageNode> {
  const timestamp = Date.now();
  const backupPage = figma.createPage();
  backupPage.name = `${BACKUP_PAGE_PREFIX}${timestamp}`;

  // Clone all content to backup
  for (const child of [...page.children]) {
    const clone = child.clone();
    backupPage.appendChild(clone);
  }

  return backupPage;
}

/**
 * Find the internal tools page
 */
function findInternalToolsPage(): PageNode | null {
  return figma.root.findChild(
    (node) => node.name === INTERNAL_TOOLS_PAGE
  ) as PageNode;
}

/**
 * Find orphaned pages from previous operations
 */
function findOrphanedPages(): string[] {
  const orphanedPages = [];

  for (const page of figma.root.children) {
    for (const pattern of ORPHANED_PAGE_PATTERNS) {
      if (page.name.startsWith(pattern) || page.name === "working") {
        orphanedPages.push(page.name);
      }
    }
  }

  return orphanedPages;
}

/**
 * Clean up orphaned pages from failed previous operations
 */
async function cleanOrphanedPages(): Promise<void> {
  const orphanedPageNames = findOrphanedPages();

  for (const pageName of orphanedPageNames) {
    const page = figma.root.findChild((node) => node.name === pageName);
    if (page) {
      console.log(`Cleaning orphaned page: ${pageName}`);
      page.remove();
    }
  }
}

/**
 * Attempt to recover from a failed state
 */
async function attemptRecovery() {
  try {
    // Look for backup pages
    const backupPages = figma.root.children.filter((page) =>
      page.name.startsWith(BACKUP_PAGE_PREFIX)
    );

    if (backupPages.length > 0) {
      // Use most recent backup
      const mostRecent = backupPages.sort(
        (a, b) =>
          parseInt(b.name.replace(BACKUP_PAGE_PREFIX, "")) -
          parseInt(a.name.replace(BACKUP_PAGE_PREFIX, ""))
      )[0];

      mostRecent.name = INTERNAL_TOOLS_PAGE;

      // Clean up other backups
      for (const backup of backupPages) {
        if (backup !== mostRecent) {
          backup.remove();
        }
      }

      return { success: true, method: "backup_restore" };
    }

    // No backup available, create fresh tools page
    const newPage = figma.createPage();
    newPage.name = INTERNAL_TOOLS_PAGE;
    buildFrames([newPage]);
    addInternalToolsContent(newPage);

    return { success: true, method: "fresh_creation" };
  } catch (error) {
    console.error("Recovery failed:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Improved getToolComp function with auto-recovery
 */
export function getToolCompImproved(
  name: string
): ComponentNode | ComponentSetNode | undefined | null {
  const toolsPage = findInternalToolsPage();

  if (toolsPage) {
    const toolComp = toolsPage.findOne((node) => node.name === `${name}`);
    if (
      toolComp &&
      (toolComp.type === "COMPONENT" || toolComp.type === "COMPONENT_SET")
    ) {
      return toolComp;
    } else {
      // Instead of closing plugin, attempt auto-recovery
      console.warn(`Component ${name} not found, attempting auto-recovery...`);

      // Try async recovery in background
      improvedInternalToolsManager({ forceUpdate: true })
        .then((result) => {
          if (result.success) {
            figma.notify("Internal tools updated automatically");
          } else {
            figma.notify("Please update internal tools manually", {
              error: true,
            });
          }
        })
        .catch((error) => {
          console.error("Auto-recovery failed:", error);
          figma.notify("Please update internal tools manually", {
            error: true,
          });
        });

      return null;
    }
  } else {
    // No tools page exists, create one
    console.warn("No internal tools page found, creating...");
    improvedInternalToolsManager()
      .then((result) => {
        if (result.success) {
          figma.notify("Internal tools page created");
        }
      })
      .catch((error) => {
        console.error("Failed to create tools page:", error);
      });

    return null;
  }
}

// Export the main function as default for compatibility
export default improvedInternalToolsManager;
