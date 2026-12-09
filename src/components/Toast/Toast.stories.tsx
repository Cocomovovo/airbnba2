import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from "./Toast";

const meta = {
  title: "Components/Toast",
  component: Toast,
  parameters: { layout: "centered", docs: { story: { inline: false, iframeHeight: 200 } } },
  decorators: [(Story) => (<div className="sb-unclip-toast" style={{ width: "100%", minHeight: "152px", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", boxSizing: "border-box", overflow: "visible" }}><style>{`.sb-unclip-toast *, .sb-unclip-toast *::before, .sb-unclip-toast *::after { position: relative !important; top: auto !important; right: auto !important; bottom: auto !important; left: auto !important; inset: auto !important; transform: none !important; max-height: none !important; }`}</style><Story /></div>)],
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
