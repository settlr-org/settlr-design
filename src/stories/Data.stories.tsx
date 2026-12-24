import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Amount,
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorState,
  InlineError,
  List,
  ListRow,
  Progress,
  SkeletonRows,
  Stack,
  IconTile,
} from "../ui";

const meta = {
  title: "Data/Rows and states",
  tags: ["autodocs"],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Rows: Story = {
  render: () => (
    <Card flush>
      <List aria-label="Expenses">
        <li>
          <ListRow
            href="#"
            leading={<Avatar name="Asha Rai" />}
            title="Dinner at Thakali Kitchen"
            meta="Asha paid · 24 Dec · split 4 ways"
            trailing={
              <Amount minor={-124000} currency="NPR" tone="out" sign="auto" />
            }
          />
        </li>
        <li>
          <ListRow
            href="#"
            leading={<Avatar name="Bikash Thapa" tone="warm" />}
            title="Fuel for the trip back, with a title that is long enough to be cut"
            meta="You paid · 23 Dec"
            trailing={
              <>
                <Amount minor={86000} currency="NPR" tone="in" sign="always" />
                <Badge tone="positive">You are owed</Badge>
              </>
            }
          />
        </li>
        <li>
          <ListRow
            leading={<Avatar name="Settlr" tone="brand" />}
            title="Settlement from Bikash"
            meta="Yesterday"
            trailing={<Badge>Settled</Badge>}
          />
        </li>
        <li>
          <ListRow
            onClick={() => {}}
            title="A row as a button"
            meta="onClick without href"
            chevron
          />
        </li>
      </List>
    </Card>
  ),
};

export const Amounts: Story = {
  render: () => (
    <Stack gap={3}>
      <Amount minor={124050} currency="NPR" />
      <Amount minor={-124050} currency="USD" tone="auto" sign="auto" />
      <Amount
        minor={124050}
        currency="EUR"
        tone="auto"
        sign="always"
        size="title"
      />
      <Amount minor={9999999900} currency="NPR" size="display" />
      <Amount minor={124050} currency="NPR" hidden />
    </Stack>
  ),
};

export const Progress_: Story = {
  name: "Progress",
  render: () => (
    <Stack gap={3}>
      <Progress value={30} label="Groceries budget" />
      <Progress value={85} label="Dining budget" />
      <Progress value={120} label="Travel budget" />
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack gap={4}>
      <Card flush>
        <SkeletonRows count={3} />
      </Card>
      <Card>
        <EmptyState
          icon={<span>✦</span>}
          title="No expenses yet"
          text="Add the first one and everyone in the group sees who paid and who owes."
          action={<Button variant="primary">Add expense</Button>}
        />
      </Card>
      <Card>
        <ErrorState
          message="We couldn't load this group. Check your connection and try again."
          retry={() => {}}
        />
      </Card>
      <Card>
        <ErrorState
          title="Not found"
          message="This group does not exist or you are not a member."
          back={{ href: "#", label: "Back to groups" }}
        />
      </Card>
      <InlineError message="Could not send the request." onDismiss={() => {}} />
    </Stack>
  ),
};

export const IconTiles = {
  render: () => (
    <div style={{ display: "flex", gap: 12 }}>
      <IconTile icon={<span aria-hidden>◎</span>} />
      <IconTile icon={<span aria-hidden>◎</span>} tone="muted" />
      <IconTile icon={<span aria-hidden>◎</span>} tone="positive" />
      <IconTile icon={<span aria-hidden>◎</span>} tone="negative" />
      <IconTile icon={<span aria-hidden>◎</span>} tone="warning" />
    </div>
  ),
};
