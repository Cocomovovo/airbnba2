import type { Meta, StoryObj } from "@storybook/react";
import { WishlistModal } from "./WishlistModal";

const meta = {
  title: "Components/WishlistModal",
  component: WishlistModal,
  parameters: { docs: { story: { inline: false, iframeHeight: 420 } } },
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
