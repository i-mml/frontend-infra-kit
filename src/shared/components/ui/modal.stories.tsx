import type { Meta, StoryObj } from "@storybook/nextjs";
import { Modal } from "@/shared/components/ui/modal";

const meta: Meta<typeof Modal> = {
  title: "UI/Modal",
  component: Modal,
};

export default meta;

type Story = StoryObj<typeof Modal>;

export const Open: Story = {
  args: {
    open: true,
    title: "Example Modal",
    onClose: () => {},
    children: "Modal content",
  },
};
