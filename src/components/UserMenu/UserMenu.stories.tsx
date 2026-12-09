import type { Meta, StoryObj } from "@storybook/react";
import { UserMenu } from "./UserMenu";
import type { UserMenuItem } from "./UserMenu";

const meta = {
  title: "Components/UserMenu",
  component: UserMenu,
  parameters: { layout: "centered", docs: { story: { inline: false, iframeHeight: 360 } } },
  decorators: [(Story) => (<div className="sb-unclip-usermenu" style={{ width: "100%", minHeight: "312px", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", boxSizing: "border-box", overflow: "visible" }}><style>{`.sb-unclip-usermenu *, .sb-unclip-usermenu *::before, .sb-unclip-usermenu *::after { position: relative !important; top: auto !important; right: auto !important; bottom: auto !important; left: auto !important; inset: auto !important; transform: none !important; max-height: none !important; }`}</style><Story /></div>)],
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
