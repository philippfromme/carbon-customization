# Camunda × Carbon Demo

A small demo application that uses [IBM Carbon](https://carbondesignsystem.com/) React components, themed and typed to match [Camunda](https://docs.camunda.io/)'s visual identity.

The goal is not to ship a product — it's to **explore how far Carbon's official theming surface stretches** when you try to give it a non-IBM brand identity.

> **Branch: `rounded-corners`**
>
> This branch adds `border-radius: 6px` overrides to Carbon components to demonstrate why shape customization is painful without a global radius token.
>
> **What works:** Buttons, tags, tiles, inputs, notifications, modals, code snippets, and the data table container all pick up the radius.
>
> **What breaks or looks inconsistent:**
>
> 1. Dropdown menu items remain square inside a rounded container — visible gap at the first and last items.
> 2. Multi-select tags inside list boxes need additional targeting to match.
> 3. Date picker calendar popover has deeply nested elements — the outer container clips but inner cells stay square.
> 4. Tooltip arrows don't adapt to rounded containers.
> 5. Overflow menus and context menus are unaffected.
> 6. Focus rings stay rectangular — `outline` doesn't follow `border-radius` consistently.
> 7. Checkbox and radio visual indicators keep their native shapes.
>
> The override block in [src/styles/app.scss](src/styles/app.scss) is ~80 lines of `!important` rules targeting individual class names. This is exactly the kind of maintenance burden you avoid with frameworks that offer a global shape/radius token (like shadcn/ui's `--radius` CSS variable).
>
> Compare the screenshots on this branch with `main` to see the visual difference and the inconsistencies.

## Stack

- Vite + React 18 + TypeScript
- `@carbon/react`, `@carbon/styles`, `@carbon/icons-react`
- Sass (modern compiler API)
- React Router for the page shell

## Run it

```bash
npm install
npm run dev
```

## Screenshots

All screenshots are auto-generated via `npm run screenshots` (Playwright).

### Dashboard

<img src="screenshots/dashboard.png" alt="Dashboard" width="720" />

### Processes

<img src="screenshots/processes.png" alt="Processes" width="720" />

### Tasks

<img src="screenshots/tasks.png" alt="Tasks" width="720" />

### Components

<img src="screenshots/components.png" alt="Components" width="720" />

### Custom components

<img src="screenshots/custom.png" alt="Custom components" width="720" />

## Screenshots

Automated full-page screenshots of every route at desktop + mobile viewports:

```bash
npm run screenshots          # builds, serves preview, captures to ./screenshots/
npm run screenshots:dev      # captures against a running `npm run dev` server
```

First-time setup needs the Playwright browser binary:

```bash
npx playwright install chromium
```

Output: `screenshots/<page>.<viewport>.png` (deleted and re-created on each run).

## What's themed

The demo customizes Carbon in three officially supported ways:

| Surface | Mechanism | File |
|---|---|---|
| **Color tokens** | `$theme:` map passed to `@use '@carbon/react'` | [src/styles/app.scss](src/styles/app.scss) |
| **Typography** | `--cds-body-font`, `--cds-heading-font`, `--cds-mono-font` CSS variables | [src/styles/app.scss](src/styles/app.scss) |
| **Per-subtree theme** | `<Theme theme="g100">` wrapping the UI Shell header | [src/components/Shell.tsx](src/components/Shell.tsx) |

Brand tokens (Camunda orange `#FC5D0D`, navy palette, fonts) live in [src/styles/_tokens.scss](src/styles/_tokens.scss) so they can be reused.

## Carbon theming: what works, what doesn't

Carbon is a deeply tokenized system. The honest summary after building this demo:

### Fully supported via tokens

These are first-class theme variables you can override in the `$theme:` map and they propagate to every component:

- **Color** — backgrounds, layers (1/2/3), text, icons, borders, links, focus, interactive states
- **Buttons** — primary / secondary / tertiary / danger across hover / active / disabled
- **Support colors** — success, warning, error, info, caution
- **Tags** — per-color backgrounds and hover variants
- **Notifications** — per-kind backgrounds, borders, action colors
- **Typography** — font families, weights, sizes, line heights via `--cds-*` CSS vars
- **Spacing scale** (`$spacing-01`…`$spacing-13`)
- **Layout sizes**, **motion durations / easings**, **breakpoints / grid**

### Supported, but not via the global theme

- **Per-subtree theming** — wrap any component tree in `<Theme theme="g10|g90|g100|white">` to switch palettes locally. This is how the demo gets a dark header sitting on top of a light body. It's powerful and probably Carbon's most useful theming feature.
- **Component-level Sass variables** — some components expose their own partials (e.g. button, tag) you can configure via `@use '@carbon/react/scss/components/<name>' with (...)`. Coverage is partial.

### Not supported (and intentionally so)

These are deliberate IBM Design Language choices, not oversights:

- **Border radius / shape scale** — Carbon 11 is square. There is no global `$border-radius` token. You can only override radius per component via raw CSS, and many components have multiple internal elements that need to match. We tried it in this demo and removed it again because the result looked inconsistent (focus rings, dropdowns, popovers, and inner inputs all bring their own corners).
- **Global elevation / shadow scale** — only a few `$box-shadow-*` partials exist; there's no semantic elevation system.
- **Global density toggle** — no single switch. Density is component-by-component (`size="sm|md|lg"` props).
- **Per-instance theming via props** — components don't take a `theme` or `color` prop. You theme by **CSS scope**, never by JSX prop.

### Practical takeaway

Carbon's theming is **wide for color and type, narrow for shape and elevation**. It's the right system if your brand is expressed primarily through palette and typography (which most enterprise brands are). It pushes back hard if your brand identity depends on rounded corners, soft shadows, or playful geometry — for that, you'd need either a fork of `@carbon/styles` or a heavy CSS override layer, both of which create maintenance burden.

For this Camunda demo the constraint felt fair: Carbon's discipline kept the result coherent, and the orange + navy + Inter combination reads as Camunda without fighting the framework.

## Building custom components

Customizing existing Carbon components has a low ceiling (great for color/type tokens, painful for shape and DOM changes). **Building new components on top of Carbon, however, is one of the system's biggest strengths.** The `/custom` page demonstrates the two strategies we recommend.

### Strategy 1 — Compose Carbon primitives

Most "custom" UI is really a composition of `Tile`, `Tag`, `Stack`, `Button`, `Popover`, etc. You get accessibility, focus management, motion, and theme reactivity for free, and you write almost no CSS.

Example: [src/components/ProcessInstanceCard.tsx](src/components/ProcessInstanceCard.tsx)

```tsx
<ClickableTile onClick={onClick}>
  <Stack gap={4}>
    <Tag type="green" renderIcon={CheckmarkFilled}>Completed</Tag>
    {/* ...meta fields... */}
  </Stack>
</ClickableTile>
```

When to reach for this: branded cards, list rows, summary panels, dashboard widgets, side panels — anything whose layout is "boxes with text and tags".

### Strategy 2 — Build from scratch with Carbon tokens

When Carbon doesn't ship the primitive you need (a process timeline, a BPMN minimap, a Gantt row), build a normal React component but **consume Carbon's Sass tokens** instead of writing literal colors.

Example: [src/components/ProcessTimeline.tsx](src/components/ProcessTimeline.tsx) + [src/components/ProcessTimeline.scss](src/components/ProcessTimeline.scss)

```scss
@use '@carbon/react/scss/spacing' as *;
@use '@carbon/react/scss/type' as *;
@use '@carbon/react/scss/theme' as *;

.process-timeline {
  padding: $spacing-05;
  background: $layer-01;
  color: $text-primary;
  border: 1px solid $border-subtle-01;
}

.process-timeline__title { @include type-style('heading-03'); }
```

The payoff: this component renders correctly under any `<Theme>` scope (the `/custom` page shows the same timeline in light + `g100` dark side by side) and it stays consistent with Carbon-native components on spacing and typography.

### What you give up vs. native Carbon components

- **Accessibility patterns** — Carbon's `Modal`, `Menu`, `Tabs`, `OverflowMenu` solve focus traps, ARIA, and keyboard nav for you. Reimplementing these is the #1 time sink. Always reach for the primitive first.
- **Dark theme reactivity** — only free if you use the token mixins shown above. Hard-coded hex values won't adapt.
- **RTL** — Carbon handles it; custom components need `padding-inline-*`, `margin-inline-*`, etc.

### Decision heuristic

```
                     custom DOM needed?
                          /        \
                        no          yes
                        /            \
              tokens enough?    accessibility-heavy?
                /     \              /        \
              yes     no           yes         no
              ↓       ↓             ↓           ↓
         compose   override     fork or      build from
         Carbon    .cds--*      compose      scratch +
         (best)    (caution)    primitives   Carbon tokens
                                             (great fit)
```

Rule of thumb: if you're writing more than ~10 lines of `.cds--*` selectors to bend a component, **build a wrapper instead**.

## Framework comparison

This demo makes Carbon's strengths and limits concrete. If you're choosing a component framework for a product that needs its own visual identity, here's how Carbon compares to the two strongest alternatives.

### Carbon

**What it is:** A full design system (components + tokens + guidelines) built for IBM products.

**Customization model:** Override ~350 color/type tokens via a Sass `$theme:` map. Switch themes per subtree with `<Theme theme="g100">`. Typography swappable via CSS custom properties.

| Strength | Limit |
|---|---|
| Deep color token system — every component respects the theme map | No global border-radius / shape token — components are square by design |
| Per-subtree theme switching (`<Theme>`) is first-class | No global elevation / shadow scale |
| Excellent accessibility out of the box | No density toggle — per-component `size` prop only |
| Rich component library (DataTable, UI Shell, Notifications…) | Component DOM is fixed — can't restructure internals without forking |
| Custom fonts work via `--cds-*-font` vars | Override surface is color/type only; shape and motion are rigid |

**Best fit:** Products that live inside or adjacent to the IBM ecosystem. Teams that want a polished, complete system and are OK with IBM's visual opinion.

### Radix Primitives

**What it is:** A set of unstyled, accessible React primitives (Dialog, Popover, Select, Tabs, etc.). You bring all the CSS.

**Customization model:** Total control. Radix provides behavior, accessibility, and keyboard handling. You own every pixel of visual output.

| Strength | Limit |
|---|---|
| Zero visual opinion — your brand from day one | You must build and maintain all styling yourself |
| Best-in-class accessibility (focus traps, ARIA, keyboard nav) | No pre-built "looks good out of the box" state |
| Composable — use only the primitives you need | No design tokens, spacing scale, or theme system included |
| Small bundle — no CSS shipped | No layout components (grid, stack) — bring your own |

**Best fit:** Teams building a custom design system from scratch who want accessible primitives without inheriting someone else's visual language.

### shadcn/ui

**What it is:** A collection of copy-paste React components built on Radix + Tailwind CSS. Not a package — you own the source.

**Customization model:** Components live in your repo. You edit them directly. Theming via Tailwind's CSS variables and a central `globals.css`.

| Strength | Limit |
|---|---|
| Full ownership — every component is a file you can change | No upstream updates — you maintain the code |
| Radius, shadows, colors, spacing all customizable via CSS variables | Requires Tailwind CSS (opinionated utility-first approach) |
| Beautiful defaults that are easy to re-brand | Smaller component set than Carbon (no DataTable, UI Shell, etc.) |
| Growing ecosystem (charts, blocks, themes) | Accessibility inherited from Radix — good but not battle-tested at IBM scale |
| Dark mode works out of the box | Some complex patterns (data grids, tree views) not covered |

**Best fit:** Teams that want beautiful, accessible components they fully own, are comfortable with Tailwind, and prefer editing source over configuring tokens.

### Verdict

| Dimension | Carbon | Radix | shadcn/ui |
|---|---|---|---|
| Color theming | Excellent | N/A (bring your own) | Good (CSS vars) |
| Typography theming | Good (CSS vars) | N/A | Good (Tailwind) |
| Shape (radius, shadow) | Not supported | Full control | Full control |
| Component richness | Very high | Low (primitives only) | Medium |
| Accessibility | Excellent | Excellent | Good (via Radix) |
| Brand ownership | Partial — IBM opinion persists in shape/motion | Total | Total |
| Maintenance burden | Low (upstream updates) | High (all CSS is yours) | Medium (source is yours) |

**If your goal is a fully branded product** that doesn't look like an IBM app, **Radix or shadcn/ui** gives you the control you need. Carbon is the right choice when you want a complete, polished system and your brand can live within its color + type customization surface.
