# Camunda × Carbon Demo

A small demo application that uses [IBM Carbon](https://carbondesignsystem.com/) React components, themed and typed to match [Camunda](https://docs.camunda.io/)'s visual identity.

The goal is not to ship a product — it's to **explore how far Carbon's official theming surface stretches** when you try to give it a non-IBM brand identity.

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

## Project layout

```
src/
  main.tsx                 # entry, mounts <App/>
  App.tsx                  # routes
  components/
    Shell.tsx              # Carbon UI Shell with g100-themed header
    ProcessInstanceCard.tsx     # Strategy 1: composed from Carbon primitives
    ProcessTimeline.tsx         # Strategy 2: custom DOM + Carbon tokens
    ProcessTimeline.scss        #   ↳ uses $spacing-*, $layer-01, type-style()
  pages/
    Dashboard.tsx          # tiles, tags, stats
    Processes.tsx          # DataTable
    Tasks.tsx              # forms, checkboxes
    Components.tsx         # buttons / inputs / feedback showcase
    Custom.tsx             # both custom-component strategies side-by-side
  styles/
    _tokens.scss           # Camunda brand tokens (colors, fonts)
    app.scss               # @use '@carbon/react' with $theme override + font vars
```

## References

- [Carbon Design System](https://carbondesignsystem.com/)
- [Carbon themes guide](https://carbondesignsystem.com/guidelines/themes/overview/)
- [Carbon design tokens](https://carbondesignsystem.com/elements/color/tokens/)
- [Camunda 8 docs](https://docs.camunda.io/)
