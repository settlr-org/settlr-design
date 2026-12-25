import type { Meta, StoryObj } from "@storybook/react-vite";
import { Amount, Button, Card, Divider, Grid, PageHeader, Section, Stack, Stat } from "../ui";

const meta = { title: "Layout/Page", tags: ["autodocs"] } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const HeaderAndSections: Story = {
  render: () => (
    <div>
      <PageHeader
        eyebrow="Shared ledgers"
        title="Groups"
        description="A home for every trip, household, event and friendship."
        actions={<Button variant="primary">New group</Button>}
      />
      <Section title="Your groups" meta="4 active ledgers" action={<Button variant="ghost" size="sm">Archived</Button>}>
        <Card>A card inside a section.</Card>
      </Section>
      <Section title="Invitations">
        <Card tone="muted">A muted card for secondary content.</Card>
      </Section>
    </div>
  ),
};

export const DetailHeader: Story = {
  render: () => (
    <PageHeader
      back={{ href: "#", label: "Groups" }}
      title="Pokhara trip"
      description="NPR · 5 members · trip"
      actions={
        <>
          <Button>Settle up</Button>
          <Button variant="primary">Add expense</Button>
        </>
      }
    />
  ),
};

export const Cards: Story = {
  render: () => (
    <Stack gap={4}>
      <Grid min="220px">
        <Card>
          <Stat label="You are owed" value={<Amount minor={386000} currency="NPR" tone="in" />} hint="across 3 groups" />
        </Card>
        <Card>
          <Stat label="You owe" value={<Amount minor={124000} currency="NPR" tone="out" />} hint="to 2 people" />
        </Card>
        <Card>
          <Stat label="Net position" value={<Amount minor={262000} currency="NPR" sign="always" tone="auto" />} hint="all groups" />
        </Card>
      </Grid>
      <Card tone="band" hero>
        <Stack gap={2}>
          <span style={{ font: "var(--ui-caption)", letterSpacing: ".08em", color: "var(--st-band-eyebrow)" }}>
            NET POSITION
          </span>
          <Amount minor={262000} currency="NPR" size="display" sign="always" />
          <span style={{ color: "var(--st-band-muted)" }}>You are owed more than you owe.</span>
        </Stack>
      </Card>
      <Card href="#">A whole card as one link, with hover and focus.</Card>
      <Divider />
      <Card flush>
        <div style={{ padding: 16 }}>Flush cards hold lists edge to edge.</div>
      </Card>
    </Stack>
  ),
};
