import { createElement } from "react";
import type { Preview } from "@storybook/react";
import { DsLocaleProvider, setLocale } from "../src/lib/i18n";
import { translateArgs } from "../src/i18n/samples";
import "../src/tokens/tokens.css"; // `pnpm ds:tokens` 산출물
import "./docs.css";
import { dsTheme } from "./theme";
import { registerFonts } from "../src/assets/fonts";

// my-assets/typo 의 글꼴을 등록한다. 웹사이트(src/main.tsx)도 같은 함수로 등록한다.
registerFonts();

setLocale("en");
document.documentElement.lang = "en";

const preview: Preview = {
  decorators: [
    (Story, context) =>
      createElement(
        DsLocaleProvider,
        { locale: "en" },
        createElement(Story, { args: translateArgs(context.args, "en") }),
      ),
  ],
  parameters: {
    docs: { theme: dsTheme },
    controls: { matchers: { color: /(background|color)$/i } },
    options: {
      // Figma 계층과 같은 순서로 보이게 한다.
      storySort: {
        order: [
          "Overview",
          "Foundation",
          ["Overview", "Color", ["Primitive", "Semantic", "Component", "Figma import"], "Typography", "Spacing", "Elevation", "Motion", "Icons"],
          "Components",
          "Policy",
        ],
      },
    },
  },
};

export default preview;
