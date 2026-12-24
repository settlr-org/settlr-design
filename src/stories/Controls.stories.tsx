import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Chip, ChipRow, IconButton, Menu, Segmented, Stack, Switch, Tabs } from "../ui";

const meta = { title: "Controls/Selection", tags: ["autodocs"] } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const [tab, setTab] = useState<"expenses" | "balances" | "settlements">("expenses");
  const [mode, setMode] = useState<"EQUAL" | "EXACT" | "PERCENTAGE" | "SHARES">("EQUAL");
  const [filters, setFilters] = useState<string[]>(["Trips"]);
  const [on, setOn] = useState(true);
  const toggle = (f: string) =>
    setFilters((list) => (list.includes(f) ? list.filter((x) => x !== f) : [...list, f]));
  return (
    <Stack gap={5}>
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
      <ChipRow label="Filter groups">
        {["All", "Trips", "Home", "Events"].map((f) => (
          <Chip key={f} selected={filters.includes(f)} onClick={() => toggle(f)} count={f === "All" ? 9 : undefined}>
            {f}
          </Chip>
        ))}
      </ChipRow>
      <Switch checked={on} onChange={setOn} label="Email me about new expenses" description="One digest per day" />
      <Menu
        label="Group actions"
        items={[
          { label: "Manage members", onSelect: () => {} },
          { label: "Export CSV", onSelect: () => {} },
          "separator",
          { label: "Archive group", onSelect: () => {}, danger: true },
        ]}
        trigger={(props) => <IconButton {...props} label="More actions" icon={<span aria-hidden>⋯</span>} variant="secondary" />}
      />
    </Stack>
  );
}

export const All: Story = { render: () => <Demo /> };
