import type { Meta, StoryObj } from "@storybook/react";
import { ServiceTab } from "./ServiceTab";

const meta = {
  title: "Components/ServiceTab",
  component: ServiceTab,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=321-4277",
    },
  },
  argTypes: {
    iconType: {
      control: "select",
      options: ["all", "homes", "hotels", "experiences", "services"],
    },
    status: {
      control: "inline-radio",
      options: ["default", "hover", "selected"],
    },
  },
} satisfies Meta<typeof ServiceTab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    iconType: "all",
    status: "default",
    children: "All",
  },
};

export const Selected: Story = {
  args: {
    iconType: "all",
    status: "selected",
    children: "All",
  },
};

export const Homes: Story = {
  args: {
    iconType: "homes",
    status: "default",
    children: "Homes",
  },
};

export const Hotels: Story = {
  args: {
    iconType: "hotels",
    status: "default",
    children: "Hotels",
  },
};

export const Experiences: Story = {
  args: {
    iconType: "experiences",
    status: "default",
    children: "Experiences",
  },
};

export const Services: Story = {
  args: {
    iconType: "services",
    status: "default",
    children: "Services",
  },
};
