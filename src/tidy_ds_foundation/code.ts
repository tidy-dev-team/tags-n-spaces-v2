import {
  handleAddAll,
  handleAddTools,
  handleToolsUpdate,
} from "./src/pagesBuildFunctions";

import { on, showUI } from "@create-figma-plugin/utilities";

export default function () {
  on("ALL", handleAddAll);
  on("TOOLS", handleAddTools);
  on("UPDATE", handleToolsUpdate);

  showUI({ height: 230, width: 350 });
}
