import type { Meta, StoryObj } from "@storybook/react";
import { UserMenu } from "./UserMenu";
import type { UserMenuItem } from "./UserMenu";

const meta = {
  title: "Components/UserMenu",
  component: UserMenu,
  parameters: { docs: { story: { inline: false, iframeHeight: 420 } } },
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=519-2864",
    },
  },
} satisfies Meta<typeof UserMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: ["Wishlists", "Trips", "Messages", "Notifications", "Help Center"],
    onSelect: (item: UserMenuItem) => console.log("Selected:", item),
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div>
        <p style={{ fontSize: "12px", color: "#717171", marginBottom: "8px" }}>Default</p>
        <UserMenu items={["Wishlists"]} />
      </div>
      <div>
        <p style={{ fontSize: "12px", color: "#717171", marginBottom: "8px" }}>Hover (simulate)</p>
        <UserMenu items={["Trips"]} />
      </div>
      <div>
        <p style={{ fontSize: "12px", color: "#717171", marginBottom: "8px" }}>Selected (click to activate)</p>
        <UserMenu items={["Messages"]} />
      </div>
    </div>
  ),
};
