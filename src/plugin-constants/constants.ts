//@ts-nocheck

//! plugin version
export const PLUGIN_VERSION = "0.8";
export const INTERNAL_TOOLS_VERSION = "1.0.7";

//! order of symbols for Tags - Enhanced with more visual variety and better readability
export const abc =
  "abcdefghijklmnopqrstuvwxyz" + // Basic lowercase letters (26)
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + // Uppercase letters (26)
  "0123456789" + // Numbers (10)
  "αβγδεζηθικλμνξοπρστυφχψω" + // Greek lowercase (24)
  "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ" + // Greek uppercase (24)
  "♠♣♥♦" + // Card suits (4)
  "●○■□▲△▼▽◆◇◊" + // Geometric shapes (11)
  "★☆✦✧✩✪✫✬✭✮✯" + // Stars (11)
  "①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳" + // Circled numbers (20)
  "⚡⚠⚙⚛⚜⚡⚽⚾⛄⛅⛈⛏⛑⛓⛔⛕" + // Symbols (15)
  "✓✗✘✚✛✜✝✞✟✠✡✢✣✤✥✦✧✨✩✪✫✬✭✮✯✰✱✲✳✴✵✶✷✸✹✺✻✼✽✾✿❀❁❂❃❄❅❆❇❈❉❊❋"; // Additional symbols (50)

//! Alternative indexing schemes for different use cases
export const NUMERIC_INDEXES = "0123456789";
export const ALPHABETIC_LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
export const ALPHABETIC_UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
export const ALPHABETIC_MIXED =
  "aAbBcCdDeEfFgGhHiIjJkKlLmMnNoOpPqQrRsStTuUvVwWxXyYzZ";
export const GEOMETRIC_SHAPES = "●○■□▲△▼▽◆◇◊★☆✦✧✩✪✫✬✭✮✯";
export const GREEK_ALPHABET =
  "αβγδεζηθικλμνξοπρστυφχψωΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ";
export const CIRCLED_NUMBERS =
  "①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳㉑㉒㉓㉔㉕㉖㉗㉘㉙㉚㉛㉜㉝㉞㉟㊱㊲㊳㊴㊵㊶㊷㊸㊹㊺㊻㊼㊽㊾㊿";

//! Indexing scheme configurations
export const INDEX_SCHEMES = {
  default: abc,
  numeric: NUMERIC_INDEXES,
  alphabetic: ALPHABETIC_LOWERCASE,
  alphabeticUpper: ALPHABETIC_UPPERCASE,
  alphabeticMixed: ALPHABETIC_MIXED,
  geometric: GEOMETRIC_SHAPES,
  greek: GREEK_ALPHABET,
  circled: CIRCLED_NUMBERS,
  minimal: ALPHABETIC_LOWERCASE + NUMERIC_INDEXES, // Simple a-z + 0-9
  extended: abc, // Full comprehensive set
};

//! accepted types of noder for Tags and Spaces
export const ACCEPTED_TYPES = ["FRAME", "INSTANCE", "COMPONENT"];

export const INTERNAL_TOOLS_PAGE = "⚙️ Internal tools";

export const UPDATE_INTERNAL_TOOLS_WARNING =
  "Please, update internal tools page";

export const DS_SIZE_MARKER = ".DS-size-marker";
export const DS_SPACING_MARKER = ".DS-spacing-marker";
export const DS_SPACING_MARKER_HAND_LENGTH = 40;
export const BACKGROUND_PADDING = 24;
export const BACT_TO_TOP_ICON = "↑";
//
//
//
//
//
//
//
//
//
//
//! documentation sections descriptions
export const ANATOMY_DESCRIPTION =
  "Anatomy is the breakdown and naming of all component elements.";
export const LAS_DESCRIPTION =
  "Layout refers to how the different elements of a component are arranged. spacing refers to the distance between these elements.\n\nSub elements - inner components within a main component.";
export const PROPERTIES_DESCRIPTION = "Changeable aspects of a component.";
export const DND_DESCRIPTION =
  "Guidance on how to use the design system components effectively and avoid common pitfalls.";
export const RN_DESCRIPTION = "Information about changes and updates.";
export const VARIANT_DESCRIPTION = "All possible variants.";
//
//
//
//
//
//
//
//
//
//
//! possible atom names
export interface AtomNames {
  [key: string]: string[];
}
export const ATOM_NAMES: AtomNames = {
  Avatar: ["avatar"],
  Button: ["button", "btn"],
  Checkbox: ["checkbox", "check", "check box"],
  Input: ["input"],
  "List item": ["list item", "listitem", "list"],
  Pagination: ["pagination"],
  "Radio button": ["radio button", "radio", "radiobutton"],
  Snackbar: ["snackbar", "snack", "snack bar"],
  Search: ["search"],
  Tab: ["tabs", "tab"],
  Tag: ["tags", "tag"],
  Chip: ["chips", "chip"],
  Toast: ["toast"],
  Toggle: ["toggle"],
  Tooltip: ["tooltip"],
};
