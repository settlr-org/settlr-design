# Settlr layout specification

The rebuild of the web and mobile interfaces, December 2026. Everything here is
built from `settlr-web/theme/theme.json` (colour), the type scale and the
spacing scale below; no screen defines its own colour or size.

## Principles

1. **Calm money.** One primary action per screen. Balances are sentences
   ("You owe Asha NPR 1,240"), amounts carry their currency code, and sign is
   shown with a word or an arrow as well as colour.
2. **Summary first, detail on demand.** Every hub (Home, a group, the wallet)
   opens with one stat row and one list. Forms and secondary data live in
   sheets and detail pages, never beside the list.
3. **One shape for a row.** Every list on both platforms is the same row:
   leading avatar or icon, title, one line of meta, trailing amount, optional
   chevron. People learn it once.
4. **Reachable.** 44 pt targets on mobile, 24 px minimum on web, keyboard
   complete, visible focus, reduced motion honoured, WCAG 2.2 AA contrast.
5. **Light and dark are the same design.** Tokens swap; nothing else changes.

## Scales

- **Spacing** (8 pt grid, 4 for hairline gaps): 4, 8, 12, 16, 24, 32, 48.
- **Radii:** 8 (controls), 14 (cards), 22 (sheets and hero cards), full (pills).
- **Type:** display 32/36 serif (page titles), title 22/28 serif (section and
  card titles), body 16/24 sans, meta 14/20 sans, caption 12/16 sans with
  letter spacing for eyebrows; amounts in the data face, tabular, at body or
  title size. Mobile uses the platform serif for display and title.
- **Elevation:** flat by default; one soft shadow for floating surfaces
  (sheets, menus, the add button).
- **Motion:** 160 ms for state changes, 240 ms for sheets; none when the user
  asks for reduced motion.

## Shell

### Web

- Left rail, 240 px, on canvas colour: brand mark, primary navigation (Home,
  Groups, Friends, Wallet, Activity), a divider, then Invites, Notifications
  (with unread dot), Settings. At 1100 px the rail collapses to a 72 px icon
  rail with tooltips; below 768 px it becomes a five-item bottom bar (Home,
  Groups, Add, Wallet, More).
- Top bar, 64 px, sticky: page title (display), optional description (meta),
  then search (opens the search page, Ctrl K), the Add button (primary,
  opens the quick-add sheet), and the account menu (theme, settings, sign
  out).
- Content area: max width 1200 px, 24 px gutters (16 on phones), 24 px
  between sections.
- Quick add is a right-hand sheet on desktop (440 px) and a bottom sheet on
  phones; it hosts the expense, settlement, transaction and new-group forms
  behind a segmented control.

### Mobile

- Five tabs: Home, Groups, Wallet, Activity, More. A floating Add button sits
  above the tab bar on Home, Groups and Wallet. More holds Friends, Personal,
  Invites, Notifications, Search and Settings as a settings-style list.
- Stack screens show a 56 pt header: back chevron, title, one optional action.
- Forms open as bottom sheets when they have up to six fields, otherwise as
  full screens with a sticky footer holding the primary action.

## Page templates

- **Dashboard** (Home, Wallet): stat row of two or three `Stat` cards, a
  primary call to action, then one or two `Section`s of rows. Home shows net
  position, groups strip, recent activity. Wallet shows balance across
  accounts, this period's in and out, then the ledger.
- **List** (Groups, Friends, Activity, Notifications, Invites, Budgets,
  Loans, Planned): `PageHeader` with count and one action, optional filter
  `Chip` row or `Tabs`, then `ListRow`s in a `Card`; `EmptyState` when there
  is nothing.
- **Detail** (group, expense, friend, account, loan, category): a hero `Card`
  with the headline amount and sentence, `Tabs` for sub-lists where there are
  several, and a secondary action menu in the header.
- **Form** (add, edit, settle, manage, settings): `Field`s in a single
  column, grouped by `Section`, `FormActions` pinned at the bottom with one
  primary and one secondary button; errors appear above the actions and
  inline on the field.
- **Auth** (login, register, verify, reset): centred card, brand on top,
  single column, one primary action.

## States

- **Loading:** skeleton rows in the shape of the page; never a spinner over
  empty content, never zeros standing in for data.
- **Empty:** an `EmptyState` with an illustration glyph, one sentence and one
  action.
- **Error:** an `ErrorState` with the message and Retry; a missing or
  forbidden record gets a way back instead of Retry.
- **Reloading:** data stays on screen; pull to refresh on mobile, a quiet
  progress bar under the top bar on web.
- **Success:** a `Toast` for three seconds, never a page-level banner.

## Component inventory

Shared by both platforms in name and props; the web library is
`settlr-web/components/ui`, the mobile library `settlr-mobile/src/ui`.

- Layout: `PageHeader`, `Section`, `Card`, `Stack`, `Grid`, `Divider`.
- Data: `Stat`, `Amount`, `ListRow`, `Avatar`, `Badge`, `Progress`,
  `Skeleton`, `EmptyState`, `ErrorState`.
- Controls: `Button`, `IconButton`, `Chip`, `Tabs`, `Segmented`, `Switch`,
  `Menu`.
- Forms: `Field`, `Input`, `AmountInput`, `Select`, `Textarea`, `Checkbox`,
  `FormActions`.
- Overlays: `Sheet`, `Dialog`, `Toast`.

## Money

- `Amount` renders `NPR 1,240.00` in the data face. Tone `in` (positive),
  `out` (negative) or `neutral`; a signed amount shows `+` or `−` and the
  tone colour, and the surrounding sentence or label repeats the direction.
- Large amounts step down one size instead of wrapping.
- The user's default currency is implicit only on Home; everywhere else the
  code is shown.
