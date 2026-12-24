import type { Meta, StoryObj } from "@storybook/react-vite";
import { AmountInput, Button, Card, Checkbox, Field, FieldRow, FormActions, Input, Select, Stack, Textarea } from "../ui";

const meta = { title: "Forms/Fields", tags: ["autodocs"] } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const ExpenseForm: Story = {
  render: () => (
    <Card style={{ maxWidth: 480 }}>
      <Stack gap={4} as="form">
        <Field label="Amount">
          {(a) => <AmountInput {...a} currency="NPR" defaultValue="1240.00" />}
        </Field>
        <Field label="Description" hint="What was it for?">
          {(a) => <Input {...a} placeholder="Dinner at Thakali Kitchen" />}
        </Field>
        <FieldRow>
          <Field label="Paid by">
            {(a) => (
              <Select {...a} defaultValue="me">
                <option value="me">You</option>
                <option value="asha">Asha Rai</option>
              </Select>
            )}
          </Field>
          <Field label="Date">{(a) => <Input {...a} type="date" defaultValue="2026-12-24" />}</Field>
        </FieldRow>
        <Field label="Category" error="Choose a category for this expense.">
          {(a) => (
            <Select {...a} defaultValue="">
              <option value="">Choose…</option>
              <option>Food</option>
            </Select>
          )}
        </Field>
        <Field label="Notes" optional>
          {(a) => <Textarea {...a} placeholder="Anything the group should know" />}
        </Field>
        <Checkbox label="Pay from my wallet account" defaultChecked />
        <FormActions
          error="Exact amounts must add up to the expense total."
          primary={<Button variant="primary" type="submit">Save expense</Button>}
          secondary={<Button type="button">Cancel</Button>}
        />
      </Stack>
    </Card>
  ),
};
