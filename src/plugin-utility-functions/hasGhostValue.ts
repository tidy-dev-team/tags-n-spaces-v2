export function hasGhostVariant(obj: any): boolean {
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const prop = obj[key];
      if (prop.type === "VARIANT" && prop.variantOptions.includes("ghost")) {
        return true;
      }
    }
  }
  return false;
}
