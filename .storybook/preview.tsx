import type { Preview } from "@storybook/react-vite";
import "../src/styles/theme.generated.css";
import "../src/ui/tokens.css";
import "../src/styles/base.css";

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    a11y: { test: "todo" },
  },
  globalTypes: {
    theme: {
      description: "Settlr theme",
      defaultValue: "light",
      toolbar: { title: "Theme", icon: "paintbrush", items: ["light", "dark"] },
    },
  },
  decorators: [
    (Story, context) => (
      <div
        className={`theme-${context.globals.theme}`}
        style={{
          minHeight: "100vh",
          background: "var(--st-canvas)",
          color: "var(--st-ink)",
          padding: 24,
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;
