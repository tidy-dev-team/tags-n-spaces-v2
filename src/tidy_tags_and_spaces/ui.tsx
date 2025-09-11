// @ts-nocheck

import {
  Button,
  Checkbox,
  Container,
  render,
  VerticalSpace,
  Textbox,
  TextboxNumeric,
  RadioButtons,
  RadioButtonsOption,
  Dropdown,
  Divider,
  Text,
  TextboxNumeric,
} from "@create-figma-plugin/ui";
import { emit, on } from "@create-figma-plugin/utilities";
import { h, JSX } from "preact";
import { useState } from "preact/hooks";

import styles from "../styles.css";

const rowStyle = {
  display: "flex",
  flexDirection: "rows",
  alignItems: "center",
  justifyContent: "space-between",
};

const consdensedRowStyleRightShift = {
  display: "flex",
  flexDirection: "rows",
  alignItems: "center",
  justifyContent: "flex-start",
  paddingLeft: " 85px",
  gap: "8px",
};

function Plugin() {
  const [tagDirection, setTagDirection] = useState<string>("top");
  const [instanceElementCheck, setInstanceElementCheck] =
    useState<boolean>(true);
  const [textElementCheck, setTextElementCheck] = useState<boolean>(false);
  const [indexLetter, setIndexLetter] = useState<string>("A");
  const [indexingScheme, setIndexingScheme] = useState<string>("alphabetic");
  const [maxWidth, setMaxWidth] = useState<number>(0);
  const [sizeCheck, setSizeCheck] = useState<boolean>(true);
  const [paddingsCheck, setPaddingsCheck] = useState<boolean>(true);
  const [spacingCheck, setSpacingCheck] = useState<boolean>(true);
  const [sameSpacingsColor, setSameSpacingsColor] = useState<boolean>(true);
  const [isShallow, setIsShallow] = useState<boolean>(true);
  const [rootElementSize, setRootElementSize] = useState<number>(16);
  const [units, setUnits] = useState<string>("px");
  const [isRootSizeEnabled, setIsRootSizeEnabled] = useState<boolean>(false);

  function handleLoadStartupParams(params) {
    if (params) {
      setTagDirection(params.tagDirection);
      setInstanceElementCheck(params.instances);
      setTextElementCheck(params.textElements);
      setSizeCheck(params.size);
      setPaddingsCheck(params.paddings);
      setSpacingCheck(params.itemspacings);
      setSameSpacingsColor(params.sameSpacingsColor);
      setUnits(params.units);
      setRootElementSize(+params.rootElementSize | 16);
      setIsRootSizeEnabled(params.isRootSizeEnabled);
      setMaxWidth(params.maxWidth);
    }
  }

  const uiState = {
    index: indexLetter,
    indexingScheme: indexingScheme,
    tagDirection: tagDirection,
    instances: instanceElementCheck,
    textElements: textElementCheck,
    size: sizeCheck,
    paddings: paddingsCheck,
    itemspacings: spacingCheck,
    sameSpacingsColor,
    units,
    isRootSizeEnabled,
    rootElementSize: isRootSizeEnabled ? rootElementSize : null,
    isShallow,
    maxWidth,
  };

  on("LOAD_DATA", async function (params) {
    try {
      handleLoadStartupParams(params);
    } catch (error) {
      console.log("error :>> ", error);
    }
  });

  function handleIndexInput(e) {
    setIndexLetter(e.target.value);
  }

  function handleMaxWidthInput(e) {
    setMaxWidth(e.target.value);
  }

  function handleRootSizeInput(e) {
    setRootElementSize(e.target.value);
  }

  function handleChange(e) {
    setTagDirection(e.target.value);
  }

  function handleTagClick() {
    emit("INPUT_TAGS", uiState);
  }

  function handleSpacingsClick() {
    emit("INPUT_SPACINGS", uiState);
  }

  const sizeOptions: Array<RadioButtonsOption> = [
    { children: <Text>Pixels</Text>, value: "px" },
    { children: <Text>Rem</Text>, value: "rem" },
    { children: <Text>Percent</Text>, value: "percent" },
    { children: <Text>Variables</Text>, value: "var" },
  ];

  function handleUnitsChange(event: JSX.TargetedEvent<HTMLInputElement>) {
    const newValue = event.currentTarget.value;
    setUnits(newValue);
    if (newValue === "rem") {
      setIsRootSizeEnabled(true);
    } else {
      setIsRootSizeEnabled(false);
    }
  }

  function handleSearchDepthCheckboxClick() {
    setIsShallow(!isShallow);
  }
  function handleSizeCheckboxClick() {
    setSizeCheck(!sizeCheck);
  }
  function handlePaddingsCheckboxClick() {
    setPaddingsCheck(!paddingsCheck);
  }
  function handleSpacingsCheckboxClick() {
    setSpacingCheck(!spacingCheck);
  }
  function handleSpacingsColorChange() {
    setSameSpacingsColor(!sameSpacingsColor);
  }
  function handleInstanceCheck() {
    setInstanceElementCheck(!instanceElementCheck);
  }
  function handleTextElementCheck() {
    setTextElementCheck(!textElementCheck);
  }
  function handleIndexingSchemeChange(
    event: JSX.TargetedEvent<HTMLInputElement>
  ) {
    setIndexingScheme(event.currentTarget.value);
  }

  const dropdownOptions = [
    { value: "top" },
    { value: "right" },
    { value: "bottom" },
    { value: "left" },
    { value: "auto" },
  ];

  const indexingSchemeOptions = [
    { value: "alphabetic", children: "Alphabetic (a, b, c...)" },
    { value: "numeric", children: "Numeric (1, 2, 3...)" },
    { value: "geometric", children: "Geometric (●, ■, ▲...)" },
    { value: "circled", children: "Circled Numbers (①, ②, ③...)" },
    { value: "default", children: "Extended (a-z, 0-9, symbols)" },
  ];

  return (
    <Container space="medium">
      <VerticalSpace space="extraLarge" />
      <h2 class={styles.title}>Tags:</h2>
      <VerticalSpace space="large" />
      <VerticalSpace space="extraSmall" />
      <div className="input-row" style={rowStyle}>
        <Text>Tag&nbsp;position: </Text>
        <Dropdown
          onChange={handleChange}
          options={dropdownOptions}
          value={tagDirection}
          variant="border"
          style={{ width: "232px" }}
        />
      </div>
      <VerticalSpace space="medium" />
      <div className="input-row" style={rowStyle}>
        <Text>Index&nbsp;style: </Text>
        <Dropdown
          onChange={handleIndexingSchemeChange}
          options={indexingSchemeOptions}
          value={indexingScheme}
          variant="border"
          style={{ width: "232px" }}
        />
      </div>
      <VerticalSpace space="large" />
      {/* <div
        style={{ display: "flex", flexDirection: "rows", alignItems: "center" }}
      >
        <div className="spacer" style={{ width: "86px" }}></div>
        <Checkbox
          value={instanceElementCheck}
          onClick={handleInstanceCheck}
        ></Checkbox>
        <Text style={{ marginRight: "16px" }}>Instances</Text>
        <Checkbox
          value={textElementCheck}
          onClick={handleTextElementCheck}
        ></Checkbox>
        <Text>Text elements</Text>
      </div>
      <VerticalSpace space="large" /> */}
      {/* <div className="input-row" style={consdensedRowStyleRightShift}>
        <TextboxNumeric
          revertOnEscapeKeyDown
          integer
          onInput={handleMaxWidthInput}
          value={maxWidth}
          variant="border"
          style={{ width: "52px" }}
        />
        <Text>Maximum element width (px)</Text>
      </div> */}
      {/* <VerticalSpace space="large" /> */}
      <div className="input-row" style={rowStyle}>
        <Textbox
          revertOnEscapeKeyDown
          integer
          onInput={handleIndexInput}
          value={indexLetter}
          maxLength="1"
          variant="border"
          style={{ width: "68px" }}
        />
        <Button fullWidth onClick={handleTagClick} style={{ width: "232px" }}>
          Build Tags
        </Button>
      </div>
      <VerticalSpace space="extraLarge" />
      <Divider />
      <VerticalSpace space="extraLarge" />
      <h2 class={styles.title}>Spacings:</h2>
      <VerticalSpace space="large" />
      <VerticalSpace space="extraSmall" />
      <div className="input-row" style={rowStyle}>
        <Text>Marks for: </Text>
        <Checkbox value={sizeCheck} onClick={handleSizeCheckboxClick}>
          <Text>Size</Text>
        </Checkbox>
        <Checkbox value={paddingsCheck} onClick={handlePaddingsCheckboxClick}>
          <Text>Paddings</Text>
        </Checkbox>
        <Checkbox value={spacingCheck} onClick={handleSpacingsCheckboxClick}>
          <Text>Spacing</Text>
        </Checkbox>
      </div>
      <VerticalSpace space="medium" />
      {/* <div
        style={{ display: "flex", flexDirection: "rows", alignItems: "center" }}
      >
        <div className="spacer" style={{ width: "84px" }}></div>
        <Checkbox
          value={sameSpacingsColor}
          onClick={handleSpacingsColorChange}
        ></Checkbox>
        <Text>Use same color for all marks</Text>
      </div>
      <VerticalSpace space="medium" />
      <div
        style={{ display: "flex", flexDirection: "rows", alignItems: "center" }}
      >
        <div className="spacer" style={{ width: "84px" }}></div>
        <Checkbox
          value={isShallow}
          onClick={handleSearchDepthCheckboxClick}
        ></Checkbox>
        <Text>Look for auto layout spacings only</Text>
      </div> */}
      {/* <VerticalSpace space="extraLarge" /> */}
      <div
        className="input-row"
        style={{
          display: "flex",
          flexDirection: "rows",
          alignItems: "baseline",
          justifyContent: "flex-start",
        }}
      >
        <Text>Units:</Text>
        <div
          className="input-row"
          style={{
            display: "flex",
            flexDirection: "rows",
            alignItems: "center",
            paddingLeft: "54px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <RadioButtons
              onChange={handleUnitsChange}
              options={sizeOptions}
              value={units}
            />
            {isRootSizeEnabled && (
              <div style={{ display: "flex", alignItems: "center" }}>
                <Text style={{ marginLeft: "38px" }}> Root size (px): </Text>
                <div style={{ marginLeft: "10px" }}>
                  <TextboxNumeric
                    revertOnEscapeKeyDown
                    integer
                    onInput={handleRootSizeInput}
                    value={rootElementSize}
                    maxLength="3"
                    variant="border"
                    style={{ width: "60px" }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <VerticalSpace space="large" />
      <Button fullWidth onClick={handleSpacingsClick}>
        Build Spacing Marks
      </Button>
      <VerticalSpace space="large" />
    </Container>
  );
}

export default render(Plugin);
