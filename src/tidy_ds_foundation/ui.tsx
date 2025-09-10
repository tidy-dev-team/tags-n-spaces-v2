import {
  Button,
  Container,
  render,
  VerticalSpace,
} from "@create-figma-plugin/ui";
import { emit, on } from "@create-figma-plugin/utilities";
import { h } from "preact";

import styles from "../styles.css";

function Plugin() {
  function handleClickAll() {
    emit("ALL", "all");
  }
  function handleClickTools() {
    emit("TOOLS", "tools");
  }
  function handleClickUpdate() {
    emit("UPDATE", "update");
  }

  return (
    <Container space="medium">
      <VerticalSpace space="extraLarge" />
      <VerticalSpace space="extraSmall" />
      <h2>Pages to build:</h2>
      <VerticalSpace space="extraLarge" />
      <Button
        fullWidth
        onClick={handleClickAll}
        // style={{ backgroundColor: "#66BF26" }}
      >
        All DS Pages
      </Button>
      <VerticalSpace space="medium" />
      <Button
        fullWidth
        onClick={handleClickTools}
        // style={{ backgroundColor: "#7E41D9" }}
      >
        Internal Tools Page Only
      </Button>
      <VerticalSpace space="medium" />
      <Button
        fullWidth
        onClick={handleClickUpdate}
        style={{ backgroundColor: "#029935" }}
      >
        Update Internal Tools
      </Button>
      <VerticalSpace space="large" />
    </Container>
  );
}

export default render(Plugin);
