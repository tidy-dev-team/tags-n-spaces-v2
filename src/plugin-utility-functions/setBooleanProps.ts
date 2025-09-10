export function setBooleanProps(
  element: InstanceNode,
  name: string,
  value: boolean
) {
  const propList = element.componentProperties;
  for (const property in propList) {
    if (property.includes(`${name}`)) {
      try {
        const newProps = {};
        //@ts-ignore
        newProps[property] = value;
        element.setProperties(newProps);
      } catch (error) {
        // console.log("error :>> ", error);
      }
    }
  }
}
