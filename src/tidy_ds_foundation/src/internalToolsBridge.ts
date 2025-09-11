// @ts-nocheck
/**
 * Integration Bridge for Modern Internal Tools
 *
 * This provides backward compatibility while migrating to the new system.
 * Existing code can continue using old function names while benefiting
 * from the improved implementation.
 */

import {
  modernInternalToolsManager,
  getInternalComponent,
  checkInternalToolsHealth,
  manualRecovery,
} from "./modernInternalTools";

/**
 * Legacy compatibility exports
 * These maintain the old API while using the new implementation
 */

// Replace the old internalToolsCheckAndUpdate function
export async function internalToolsCheckAndUpdate() {
  return await modernInternalToolsManager({ mode: "auto", verbose: false });
}

// Replace the old getToolComp function
export function getToolComp(name: string) {
  return getInternalComponent(name);
}

// Replace the old handleToolsUpdate function
export async function handleToolsUpdate() {
  return await modernInternalToolsManager({ mode: "force", verbose: true });
}

/**
 * Enhanced API for new features
 */

// Quick health check for UI indicators
export async function getToolsStatus() {
  const health = await checkInternalToolsHealth();
  return {
    isHealthy: health.status === "healthy",
    needsUpdate: health.status === "warning" || health.status === "critical",
    isCritical: health.status === "critical",
    message:
      health.issues.length > 0
        ? health.issues.join(", ")
        : "All systems operational",
  };
}

// Auto-recovery for failed operations
export async function autoRecover() {
  console.log("Attempting auto-recovery of internal tools...");
  return await manualRecovery({
    forceCleanup: false,
    removeOrphaned: true,
  });
}

// Emergency reset (last resort)
export async function emergencyReset() {
  console.log("Performing emergency reset of internal tools...");
  return await manualRecovery({
    forceCleanup: true,
    forceRebuild: true,
    removeOrphaned: true,
  });
}

/**
 * Migration helper to update existing code
 */
export function migrationGuide() {
  return {
    replacements: {
      "internalToolsCheckAndUpdate()":
        "internalToolsCheckAndUpdate() // Now uses modern system",
      "getToolComp(name)": "getToolComp(name) // Now has auto-recovery",
      "handleToolsUpdate()": "handleToolsUpdate() // Now atomic and safe",
    },
    newFeatures: {
      "getToolsStatus()": "Quick health check for UI",
      "autoRecover()": "Automatic recovery from failures",
      "modernInternalToolsManager()": "Full control with options",
    },
    benefits: [
      'No more stuck "working" pages',
      "Automatic error recovery",
      "Atomic operations prevent corruption",
      "Better user feedback",
      "Version management",
      "Detailed health monitoring",
    ],
  };
}

// Re-export everything for convenience
export * from "./modernInternalTools";
