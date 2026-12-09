import type { Meta, StoryObj } from "@storybook/react";
import { WishlistModal } from "./WishlistModal";

const meta = {
  title: "Components/WishlistModal",
  component: WishlistModal,
  parameters: { docs: { story: { inline: false, iframeHeight: 480 } } },
  decorators: [(Story) => (<div className="story-center-wrap" style={{ minHeight: "448px", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "16px" }}><style>{`.story-center-wrap > * { position: relative !important; inset: auto !important; transform: none !important; margin: 0 auto !important; }`}</style><Story /></div>)],
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    isOpen: { control: "boolean" },
  },
} satisfies Meta<typeof WishlistModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
    onSave: (name: string) => alert(`Saved: ${name}`),
    listingTitle: "Gangnam, Seoul",
    listingImage: "",
  },
};

export const Closed: Story = {
  args: {
    isOpen: false,
    onClose: () => {},
    onSave: (name: string) => alert(`Saved: ${name}`),
  },
};
