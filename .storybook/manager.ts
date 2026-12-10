import { addons } from "storybook/internal/manager-api";
import { dsTheme } from "./theme";

addons.setConfig({
  theme: dsTheme,
  sidebar: {
    renderLabel: (item) => item.name,
  },
});
