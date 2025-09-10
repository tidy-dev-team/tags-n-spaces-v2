import {
  Button,
  Container,
  render,
  VerticalSpace,
} from "@create-figma-plugin/ui";
import { emit } from "@create-figma-plugin/utilities";
import { h } from "preact";
import { useState } from "preact/hooks";

function Plugin() {
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateDocumentation = () => {
    setIsLoading(true);
    emit("CREATE_DOCUMENTATION");
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <Container space="medium">
      <VerticalSpace space="large" />
      <Button fullWidth loading={isLoading} onClick={handleCreateDocumentation}>
        Create Documentation
      </Button>
      <VerticalSpace space="small" />
    </Container>
  );
}

export default render(Plugin);
