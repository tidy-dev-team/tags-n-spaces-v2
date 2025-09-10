export function setVariantProps(
  element: InstanceNode,
  name: string,
  value: string
  // propCollector?: any
) {
  const propList = element.componentProperties;
  for (const property in propList) {
    if (property.includes(`${name}`) && propList[property].type === "VARIANT") {
      try {
        const newProps = {};
        //@ts-ignore
        newProps[property] = value;
        element.setProperties(newProps);
      } catch (error) {
        element.opacity = 0;
        console.log(
          `error :>> element with property ${property} and value ${value} doesn't exist on element ${element}`
        );
      }
    }
  }
}
