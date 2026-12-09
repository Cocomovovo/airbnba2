import type { Meta, StoryObj } from "@storybook/react";
import { LanguageMenu } from "./LanguageMenu";
import type { Language } from "./LanguageMenu";

const meta = {
  title: "Components/LanguageMenu",
  component: LanguageMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=519-2896",
    },
  },
} satisfies Meta<typeof LanguageMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    languages: ["English", "繁體中文", "日本語", "한국어"],
    selected: "English",
    onSelect: (language: Language) => console.log("Selected:", language),
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div>
        <p style={{ fontSize: "12px", color: "#717171", marginBottom: "8px" }}>Default</p>
        <LanguageMenu languages={["English"]} selected="English" />
      </div>
      <div>
        <p style={{ fontSize: "12px", color: "#717171", marginBottom: "8px" }}>Hover (simulate)</p>
        <LanguageMenu languages={["繁體中文"]} selected="English" />
      </div>
      <div>
        <p style={{ fontSize: "12px", color: "#717171", marginBottom: "8px" }}>Selected</p>
        <LanguageMenu languages={["日本語"]} selected="日本語" />
      </div>
    </div>
  ),
};
