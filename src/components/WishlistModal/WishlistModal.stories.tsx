import type { Meta, StoryObj } from "@storybook/react";
import { WishlistModal } from "./WishlistModal";

const meta = {
  title: "Components/WishlistModal",
  component: WishlistModal,
  parameters: { layout: "centered", docs: { story: { inline: false, iframeHeight: 640 } } },
  decorators: [(Story) => (<div className="sb-unclip-wishlistmodal" style={{ width: "100%", minHeight: "592px", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", boxSizing: "border-box", overflow: "visible" }}><style>{`.sb-unclip-wishlistmodal *, .sb-unclip-wishlistmodal *::before, .sb-unclip-wishlistmodal *::after { position: relative !important; top: auto !important; right: auto !important; bottom: auto !important; left: auto !important; inset: auto !important; transform: none !important; max-height: none !important; }`}</style><Story /></div>)],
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
