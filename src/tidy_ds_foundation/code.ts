import {
  handleAddAll,
  handleAddTools,
  handleToolsUpdate,
} from "./src/pagesBuildFunctions";

// Import the new modern internal tools system
import {
  modernInternalToolsManager,
  getToolsStatus,
  autoRecover,
} from "./src/internalToolsBridge";

import { on, showUI } from "@create-figma-plugin/utilities";

export default function () {
  on("ALL", handleAddAll);
  on("TOOLS", handleAddTools);
  on("UPDATE", handleToolsUpdate);

  // Add new handlers for improved tools management
  on("TOOLS_STATUS", async () => {
    const status = await getToolsStatus();
    figma.ui.postMessage({ type: "TOOLS_STATUS", data: status });
  });

  on("AUTO_RECOVER", async () => {
    const result = await autoRecover();
    figma.ui.postMessage({ type: "RECOVERY_RESULT", data: result });
  });

  on("MODERN_UPDATE", async () => {
    const result = await modernInternalToolsManager({
      mode: "force",
      verbose: true,
    });
    figma.ui.postMessage({ type: "UPDATE_RESULT", data: result });
  });

  showUI({ height: 230, width: 350 });
}
