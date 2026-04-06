import type { Meta, StoryObj } from "@storybook/nextjs";
import { Table } from "@/shared/components/ui/table";

const meta: Meta<typeof Table> = {
  title: "UI/Table",
  component: Table,
};

export default meta;

type Story = StoryObj<typeof Table>;

export const Default: Story = {
  args: {
    headers: ["Name", "Role"],
    rows: [["Alex", "Admin"], ["Sam", "User"]],
  },
};
