import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from "./Toast";

const meta = {
  title: "Components/Toast",
  component: Toast,
  parameters: { docs: { story: { inline: false, iframeHeight: 180 } } },
  decorators: [(Story) => (<div className="story-center-wrap" style={{ minHeight: "148px", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "16px" }}><style>{`.story-center-wrap > * { position: relative !important; inset: auto !important; transform: none !important; margin: 0 auto !important; }`}</style><Story /></div>)],
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    message: "Saved to My Favorites",
    thumbnailSrc: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'%3E%3Crect width='44' height='44' rx='8' fill='%23E0E0E0'/%3E%3C/svg%3E",
    onChange: () => alert("Change clicked"),
    onDismiss: () => {},
    autoDismissMs: 0,
  },
};

export const WithoutThumbnail: Story = {
  args: {
    message: "Saved to My Favorites",
    onChange: () => alert("Change clicked"),
    onDismiss: () => {},
    autoDismissMs: 0,
  },
};
