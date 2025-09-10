export function removeFramesFromFoundation(pages: PageNode[]) {
  pages.forEach((page) => {
    if (page.name.startsWith("     ↪")) {
      page.findChild((child: any) => child.name === "Documentation")?.remove();
      page.findChild((child: any) => child.name === "QA")?.remove();
    }
  });
}
