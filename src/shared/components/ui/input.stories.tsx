import type { Meta, StoryObj } from "@storybook/nextjs";
import { Input } from "@/shared/components/ui/input";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: "Type here...",
  },
};
