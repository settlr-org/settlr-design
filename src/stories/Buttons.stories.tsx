import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, IconButton, Stack } from "../ui";

const meta = {
  title: "Controls/Button",
  component: Button,
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

const Plus = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Variants: Story = {
  args: { children: "Add expense" },
  render: () => (
    <Stack gap={4}>
      <Stack direction="row" gap={2} wrap>
        <Button variant="primary" icon={<Plus />}>Add expense</Button>
        <Button>Settle up</Button>
        <Button variant="ghost">View all</Button>
        <Button variant="danger">Delete group</Button>
        <Button variant="primary" loading>Saving</Button>
        <Button variant="primary" disabled>Disabled</Button>
      </Stack>
      <Stack direction="row" gap={2} align="center" wrap>
        <Button size="sm" variant="primary">Small</Button>
        <Button variant="primary">Medium</Button>
        <Button size="lg" variant="primary">Large</Button>
        <IconButton label="Add" icon={<Plus />} variant="primary" />
        <IconButton label="More" icon={<span aria-hidden>⋯</span>} />
        <Button href="#" variant="secondary">As a link</Button>
      </Stack>
      <Button variant="primary" full>Full width</Button>
    </Stack>
  ),
};
