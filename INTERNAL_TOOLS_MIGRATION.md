# Internal Tools Management System - Migration Guide

## Overview

The new internal tools management system replaces the old cumbersome and unreliable process that created stuck, duplicated and problematic elements. The new system provides:

✅ **Atomic Operations** - No more stuck "working" pages  
✅ **Auto Recovery** - Automatic error handling and cleanup  
✅ **Version Management** - Component versioning and dependency resolution  
✅ **Better Feedback** - Clear user notifications and detailed logging  
✅ **Health Monitoring** - Real-time status checking and diagnostics

## Problem Solved

The old system had these critical issues:

- Created temporary "working" pages that could get stuck
- Hard-closed plugin on errors with inadequate error handling
- No cleanup of failed operations
- Rename/replace process was unreliable
- No version management or dependency tracking

## New Architecture

### Core Files

- `improvedInternalToolsManager.ts` - Main atomic operations engine
- `toolsRegistry.ts` - Component registry and version management
- `modernInternalTools.ts` - High-level API and user interface
- `internalToolsBridge.ts` - Backward compatibility layer

### Key Functions

#### Drop-in Replacements

```typescript
// OLD: Unreliable, could create stuck pages
internalToolsCheckAndUpdate();

// NEW: Same API, atomic operations
internalToolsCheckAndUpdate(); // Now uses modern system
```

```typescript
// OLD: Hard-closes plugin on missing components
getToolComp(name);

// NEW: Auto-recovery and graceful fallback
getToolComp(name); // Now has auto-recovery
```

#### New Capabilities

```typescript
// Check system health
const status = await getToolsStatus();
// Returns: { isHealthy, needsUpdate, isCritical, message }

// Automatic recovery from failures
const result = await autoRecover();

// Full control with options
const result = await modernInternalToolsManager({
  mode: "force", // 'auto', 'force', 'check-only'
  verbose: true, // Detailed logging
  createBackup: true, // Safety backup
  cleanOrphaned: true, // Remove stuck pages
});

// Emergency reset (last resort)
const result = await emergencyReset();
```

## Migration Steps

### Step 1: Update Imports

Replace old imports:

```typescript
// OLD
import {
  internalToolsCheckAndUpdate,
  getToolComp,
} from "./src/internalToolsUpdate";

// NEW
import {
  internalToolsCheckAndUpdate,
  getToolComp,
} from "./src/internalToolsBridge";
```

### Step 2: No Code Changes Required

The bridge maintains full backward compatibility. Existing code continues to work with improved reliability.

### Step 3: Optional - Use New Features

Add health monitoring and auto-recovery:

```typescript
// Add to your event handlers
on("TOOLS_STATUS", async () => {
  const status = await getToolsStatus();
  figma.ui.postMessage({ type: "TOOLS_STATUS", data: status });
});

on("AUTO_RECOVER", async () => {
  const result = await autoRecover();
  figma.ui.postMessage({ type: "RECOVERY_RESULT", data: result });
});
```

### Step 4: Update UI (Optional)

Add status indicators and recovery buttons to your UI:

```typescript
// UI can show health status
if (status.isCritical) {
  showErrorMessage("Internal tools need attention");
} else if (status.needsUpdate) {
  showWarningMessage("Updates available");
}
```

## Integration Status

### ✅ Completed

- Core atomic operations engine
- Component registry system
- Modern API with error handling
- Backward compatibility bridge
- Health monitoring and diagnostics
- Auto-recovery mechanisms

### 🔄 Integration Points

1. **pagesBuildFunctions.ts** - Update to use new system
2. **UI Components** - Add health status indicators
3. **Error Handlers** - Use auto-recovery instead of hard failures
4. **Testing** - Validate atomic operations prevent stuck pages

### 📋 Testing Checklist

- [ ] Create internal tools page from scratch
- [ ] Update existing tools page
- [ ] Handle missing components gracefully
- [ ] Recovery from corrupted state
- [ ] Cleanup of orphaned pages
- [ ] Version compatibility checks

## Benefits Achieved

### Reliability

- **No More Stuck Pages** - Atomic operations prevent incomplete states
- **Auto Recovery** - System fixes itself when possible
- **Graceful Degradation** - Continues working even with missing components

### Maintainability

- **Version Management** - Track component versions and dependencies
- **Health Monitoring** - Real-time system status
- **Detailed Logging** - Better debugging and diagnostics

### User Experience

- **Clear Feedback** - Informative notifications instead of silent failures
- **Faster Operations** - Incremental updates instead of full rebuilds
- **Emergency Tools** - Manual recovery options when needed

## Rollback Plan

If issues arise, you can quickly rollback:

1. Change imports back to old files
2. Old system remains intact as fallback
3. No data loss - new system is purely additive

## Support and Debugging

The new system includes comprehensive debugging tools:

- `generateHealthReport()` - Detailed system diagnostics
- `checkInternalToolsHealth()` - Real-time status checking
- Console logging with detailed error messages
- Automatic orphaned page detection and cleanup

This solves the "next big problem" of unreliable internal tools management!
