import type { Meta, StoryObj } from "@storybook/react";
import { ListingDetailPage } from "./ListingDetailPage";

const meta = {
  title: "Pages/ListingDetail",
  component: ListingDetailPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=321-2984",
    },
  },
} satisfies Meta<typeof ListingDetailPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onLogoClick: () => {},
    onReserve: () => {},
    listing: null,
  },
};
