import type { Meta, StoryObj } from "@storybook/react";
import { WishlistModal } from "./WishlistModal";

const meta = {
  title: "Components/WishlistModal",
  component: WishlistModal,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      story: {
        inline: false,
        iframeHeight: 680,
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        className="sb-modal-stage"
        style={{
          position: "relative",
          width: "100%",
          minHeight: "640px",
          overflow: "hidden",
        }}
      >
        <style>{`
          .sb-modal-stage > div {
            position: relative !important;
            inset: auto !important;
            width: 100% !important;
            min-height: 640px !important;
          }
        `}</style>
        <Story />
      </div>
    ),
  ],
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