// Documentation Composer Plugin Code
import { on } from "@create-figma-plugin/utilities";

export default function () {
  on("CREATE_DOCUMENTATION", () => {
    // Handle documentation creation
    figma.notify("Documentation Composer activated");
  });

  on("CLOSE", () => {
    figma.closePlugin();
  });
}
