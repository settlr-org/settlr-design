import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, ConfirmProvider, Dialog, Field, FormActions, Input, Sheet, Stack, ToastProvider, useConfirm, useToast } from "../ui";

const meta = {
  title: "Overlays/Sheet, dialog, toast",
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <ConfirmProvider>
        <ToastProvider>
          <Story />
        </ToastProvider>
      </ConfirmProvider>
    ),
  ],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const [sheet, setSheet] = useState(false);
  const [dialog, setDialog] = useState(false);
  const confirm = useConfirm();
  const toast = useToast();
  return (
    <Stack direction="row" gap={2} wrap>
      <Button variant="primary" onClick={() => setSheet(true)}>Open sheet</Button>
      <Button onClick={() => setDialog(true)}>Open dialog</Button>
      <Button
        variant="danger"
        onClick={async () => {
          const ok = await confirm({
            title: "Delete this group?",
            description: "Every expense and settlement in it goes too.",
            confirmLabel: "Delete",
            danger: true,
            requireText: "DELETE",
          });
          toast({ message: ok ? "Group deleted." : "Kept the group.", tone: ok ? "negative" : "neutral" });
        }}
      >
        Confirm with typing
      </Button>
      <Button onClick={() => toast({ message: "Expense saved.", action: { label: "Undo", onClick: () => {} } })}>
        Show toast
      </Button>
      {sheet && (
        <Sheet
          title="Add expense"
          description="Pokhara trip · NPR"
          onClose={() => setSheet(false)}
          footer={
            <FormActions
              primary={<Button variant="primary" onClick={() => setSheet(false)}>Save</Button>}
              secondary={<Button onClick={() => setSheet(false)}>Cancel</Button>}
            />
          }
        >
          <Stack gap={4}>
            <Field label="Description">{(a) => <Input {...a} data-autofocus />}</Field>
            <Field label="Amount">{(a) => <Input {...a} type="number" />}</Field>
          </Stack>
        </Sheet>
      )}
      {dialog && (
        <Dialog
          title="Leave this group?"
          description="You can be invited back any time."
          onClose={() => setDialog(false)}
          actions={
            <Stack direction="row" gap={2}>
              <Button full onClick={() => setDialog(false)}>Stay</Button>
              <Button full variant="primary" onClick={() => setDialog(false)}>Leave</Button>
            </Stack>
          }
        />
      )}
    </Stack>
  );
}

export const All: Story = { render: () => <Demo /> };
