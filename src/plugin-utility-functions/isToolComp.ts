import { isToolsPage } from "./micro_utils";

export function getToolComp(
  name: string
): ComponentNode | ComponentSetNode | undefined | null {
  const toolsPage = isToolsPage();

  if (toolsPage) {
    const toolComp = toolsPage.findOne((node) => node.name === `${name}`);
    if (
      toolComp &&
      (toolComp.type === "COMPONENT" || toolComp.type === "COMPONENT_SET")
    ) {
      return toolComp;
    } else {
      figma.closePlugin(
        'Please, update inernal tools page (Run "Build DS Pages -> Update Internal Tools" plugin)'
      );
      return;
    }
  }
}
