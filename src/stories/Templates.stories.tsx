import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  Amount,
  Avatar,
  Badge,
  Button,
  Card,
  Chip,
  ChipRow,
  EmptyState,
  Field,
  FieldRow,
  FormActions,
  Grid,
  Input,
  List,
  ListRow,
  PageHeader,
  Progress,
  Section,
  Segmented,
  Select,
  Stack,
  Stat,
  Tabs,
  AmountInput,
} from "../ui";

const meta = { title: "Templates/Pages" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const people = ["Asha Rai", "Bikash Thapa", "Chandra Gurung", "Devi Shrestha"];

export const Dashboard: Story = {
  name: "Home (dashboard)",
  render: () => (
    <div style={{ maxWidth: 1100 }}>
      <PageHeader
        eyebrow="Good evening, Nabin"
        title="Home"
        description="Everything that needs you, in one place."
        actions={
          <>
            <Button>Settle up</Button>
            <Button variant="primary">Add expense</Button>
          </>
        }
      />
      <Grid min="220px" gap={4}>
        <Card tone="band" hero>
          <Stack gap={2}>
            <span style={{ font: "var(--ui-caption)", letterSpacing: ".08em", color: "var(--st-band-eyebrow)" }}>NET POSITION</span>
            <Amount minor={262000} currency="NPR" size="display" sign="always" />
            <span style={{ color: "var(--st-band-muted)" }}>You are owed NPR 3,860 and owe NPR 1,240.</span>
          </Stack>
        </Card>
        <Card>
          <Stat label="You are owed" value={<Amount minor={386000} currency="NPR" tone="in" />} hint="from 3 people" />
        </Card>
        <Card>
          <Stat label="You owe" value={<Amount minor={124000} currency="NPR" tone="out" />} hint="to Asha" />
        </Card>
      </Grid>
      <div style={{ height: 24 }} />
      <Section title="Groups" meta="4 active" action={<Button variant="ghost" size="sm" href="#">All groups</Button>}>
        <Grid min="200px" gap={3}>
          {[
            ["Pokhara trip", "5 members", 86000],
            ["Flat 3B", "3 members", -124000],
            ["Dashain dinner", "8 members", 0],
          ].map(([name, meta, bal]) => (
            <Card key={String(name)} href="#">
              <Stack gap={1}>
                <strong>{name}</strong>
                <span style={{ font: "var(--ui-meta)", color: "var(--ui-muted-strong)" }}>{meta}</span>
                <Amount minor={Number(bal)} currency="NPR" tone="auto" sign="always" />
              </Stack>
            </Card>
          ))}
        </Grid>
      </Section>
      <Section title="Recent" action={<Button variant="ghost" size="sm" href="#">Activity</Button>}>
        <Card flush>
          <List aria-label="Recent activity">
            {[
              ["Dinner at Thakali Kitchen", "Asha paid · Pokhara trip", -124000],
              ["Fuel", "You paid · Pokhara trip", 86000],
              ["Rent", "Devi paid · Flat 3B", -4100000],
            ].map(([t, m, a], i) => (
              <li key={i}>
                <ListRow
                  href="#"
                  leading={<Avatar name={people[i]} tone={i % 2 ? "warm" : "cool"} />}
                  title={String(t)}
                  meta={String(m)}
                  trailing={<Amount minor={Number(a)} currency="NPR" tone="auto" sign="auto" />}
                />
              </li>
            ))}
          </List>
        </Card>
      </Section>
    </div>
  ),
};

export const ListPage: Story = {
  name: "Groups (list)",
  render: () => {
    const [filter, setFilter] = useState("All");
    return (
      <div style={{ maxWidth: 900 }}>
        <PageHeader title="Groups" description="4 active ledgers" actions={<Button variant="primary">New group</Button>}>
          <ChipRow label="Filter">
            {["All", "Trips", "Home", "Events", "Archived"].map((f) => (
              <Chip key={f} selected={filter === f} onClick={() => setFilter(f)}>{f}</Chip>
            ))}
          </ChipRow>
        </PageHeader>
        <Card flush>
          <List aria-label="Groups">
            {[
              ["Pokhara trip", "Trip · 5 members · NPR", 86000, "You are owed"],
              ["Flat 3B", "Home · 3 members · NPR", -124000, "You owe"],
              ["Dashain dinner", "Event · 8 members · NPR", 0, "Settled"],
              ["Weekend hike", "Trip · 2 members · USD", 2500, "You are owed"],
            ].map(([t, m, a, b], i) => (
              <li key={i}>
                <ListRow
                  href="#"
                  leading={<Avatar name={String(t)} tone={i % 2 ? "warm" : "cool"} size={40} />}
                  title={String(t)}
                  meta={String(m)}
                  trailing={
                    <>
                      <Amount minor={Number(a)} currency={i === 3 ? "USD" : "NPR"} tone="auto" sign="always" />
                      <Badge tone={Number(a) > 0 ? "positive" : Number(a) < 0 ? "negative" : "neutral"}>{String(b)}</Badge>
                    </>
                  }
                />
              </li>
            ))}
          </List>
        </Card>
      </div>
    );
  },
};

export const DetailPage: Story = {
  name: "Group (detail)",
  render: () => {
    const [tab, setTab] = useState<"expenses" | "balances" | "settlements">("expenses");
    return (
      <div style={{ maxWidth: 900 }}>
        <PageHeader
          back={{ href: "#", label: "Groups" }}
          title="Pokhara trip"
          description="Trip · 5 members · NPR"
          actions={
            <>
              <Button>Settle up</Button>
              <Button variant="primary">Add expense</Button>
            </>
          }
        />
        <Card hero>
          <Grid min="180px" gap={4}>
            <Stat label="Your balance" value={<Amount minor={86000} currency="NPR" tone="in" sign="always" />} hint="Bikash owes you" />
            <Stat label="Group total" value={<Amount minor={4860000} currency="NPR" />} hint="12 expenses" />
            <Stat label="Your share" value={<Amount minor={972000} currency="NPR" />} hint="20 % of spending" />
          </Grid>
        </Card>
        <div style={{ height: 24 }} />
        <Tabs
          label="Group views"
          value={tab}
          onChange={setTab}
          tabs={[
            { id: "expenses", label: "Expenses", count: 12 },
            { id: "balances", label: "Balances" },
            { id: "settlements", label: "Settlements", count: 2 },
          ]}
        />
        {tab === "expenses" ? (
          <Card flush>
            <List aria-label="Expenses">
              {[
                ["Dinner at Thakali Kitchen", "Asha paid · 24 Dec", -124000],
                ["Fuel for the trip back", "You paid · 23 Dec", 86000],
                ["Hotel Lakeside, two nights", "Chandra paid · 22 Dec", -1800000],
              ].map(([t, m, a], i) => (
                <li key={i}>
                  <ListRow href="#" leading={<Avatar name={people[i]} />} title={String(t)} meta={String(m)} trailing={<Amount minor={Number(a)} currency="NPR" tone="auto" sign="auto" />} />
                </li>
              ))}
            </List>
          </Card>
        ) : tab === "balances" ? (
          <Card>
            <Stack gap={3}>
              {people.map((p, i) => (
                <Stack key={p} direction="row" align="center" gap={3}>
                  <Avatar name={p} />
                  <span style={{ flex: 1 }}>{p}</span>
                  <Amount minor={[86000, -42000, 0, 12000][i]} currency="NPR" tone="auto" sign="always" />
                </Stack>
              ))}
              <Progress value={62} label="Settled share" />
            </Stack>
          </Card>
        ) : (
          <Card>
            <EmptyState title="No settlements yet" text="When someone pays what they owe, it shows here." action={<Button variant="primary">Settle up</Button>} />
          </Card>
        )}
      </div>
    );
  },
};

export const FormPage: Story = {
  name: "Add expense (form)",
  render: () => {
    const [mode, setMode] = useState<"EQUAL" | "EXACT" | "PERCENTAGE" | "SHARES">("EQUAL");
    return (
      <div style={{ maxWidth: 560 }}>
        <PageHeader back={{ href: "#", label: "Pokhara trip" }} title="Add expense" />
        <Card>
          <Stack gap={4} as="form">
            <Field label="Amount">{(a) => <AmountInput {...a} currency="NPR" data-autofocus />}</Field>
            <Field label="Description">{(a) => <Input {...a} placeholder="What was it for?" />}</Field>
            <FieldRow>
              <Field label="Paid by">
                {(a) => (
                  <Select {...a}>
                    <option>You</option>
                    {people.map((p) => <option key={p}>{p}</option>)}
                  </Select>
                )}
              </Field>
              <Field label="Date">{(a) => <Input {...a} type="date" defaultValue="2026-12-24" />}</Field>
            </FieldRow>
            <Section title="Split">
              <Stack gap={3}>
                <Segmented
                  label="Split mode"
                  value={mode}
                  onChange={setMode}
                  options={[
                    { id: "EQUAL", label: "Equal" },
                    { id: "EXACT", label: "Exact" },
                    { id: "PERCENTAGE", label: "Percent" },
                    { id: "SHARES", label: "Shares" },
                  ]}
                />
                <ChipRow label="Participants">
                  {["You", ...people].map((p, i) => (
                    <Chip key={p} selected={i < 4} onClick={() => {}} icon={<Avatar name={p} size={20} />}>{p}</Chip>
                  ))}
                </ChipRow>
              </Stack>
            </Section>
            <FormActions primary={<Button variant="primary">Save expense</Button>} secondary={<Button>Cancel</Button>} />
          </Stack>
        </Card>
      </div>
    );
  },
};
