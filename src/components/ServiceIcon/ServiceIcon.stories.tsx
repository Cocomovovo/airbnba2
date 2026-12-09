import type { Meta, StoryObj } from "@storybook/react";
import { ServiceIcon } from "./ServiceIcon";
import type { ServiceIconType } from "./ServiceIcon";

const meta = {
  title: "Components/ServiceIcon",
  component: ServiceIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    type: {
      control: "select",
      options: ["all", "homes", "hotels", "experiences", "services"],
    },
    size: { control: "number" },
  },
} satisfies Meta<typeof ServiceIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  args: {
    type: "all",
    size: 40,
  },
};

export const Homes: Story = {
  args: {
    type: "homes",
    size: 40,
  },
};

export const Hotels: Story = {
  args: {
    type: "hotels",
    size: 40,
  },
};

export const Experiences: Story = {
  args: {
    type: "experiences",
    size: 40,
  },
};

export const Services: Story = {
  args: {
    type: "services",
    size: 40,
  },
};

export const AllTypes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
      {(["all", "homes", "hotels", "experiences", "services"] as ServiceIconType[]).map((type) => (
        <div key={type} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <ServiceIcon type={type} size={40} />
          <span style={{ fontSize: "12px", color: "#717171", textTransform: "capitalize" }}>{type}</span>
        </div>
      ))}
    </div>
  ),
};
