# Lumerate Interview App

An interview-ready React app that combines a production-style design system with a Lumerate-inspired industry intelligence dashboard.

The project is intentionally split into two layers:

1. A reusable component library for shared UI patterns.
2. A real dashboard demo that consumes the library and presents research briefs in a way that matches Lumerate's editorial, people-led brand.

## What Is Included

- Design tokens in JSON with generated SCSS variables and semantic theme maps for light and dark mode.
- A reusable component library with Button, Input, searchable Select, portal Modal, Tabs, Carousel, compound Table, Badge, Tag, Spinner, and theme utilities.
- A dashboard demo built around research briefs rather than generic company records.
- Storybook stories with docs, actions, interaction coverage, and Vitest integration.
- Jest and Vitest coverage focused on behavior, accessibility, and component interaction.
- A polished visual system with an editorial layout, warm accent colors, and responsive behavior.

## Dashboard Model

The main demo in `src/app/CompanyDashboard.tsx` now models an industry intelligence workspace. Each row represents a research brief with:

- Title
- Industry
- Audience
- Owner
- Source count
- Expert count
- Signal score
- Status, such as Draft, In Review, Published, or Trending
- Last updated date
- Tags and a short summary

That shape is a closer fit for Lumerate than a generic sales dashboard because it shows the output of research and analysis, not just account metrics.

## Quick Start

Install dependencies and start the app:

```bash
npm install
npm run dev
```

Useful commands:

- `npm run build` to type-check and build the production bundle.
- `npm run lint` to run static checks.
- `npm run test` for the Jest suite.
- `npm run test:vitest` for the Vitest component tests.
- `npm run test:all` to run both test runners.
- `npm run storybook` to launch Storybook.
- `npm run storybook:build` to generate the static Storybook output.
- `npm run tokens:build` to regenerate design token output.

## Folder Structure

```text
src/
  app/
    data/
      briefs.ts
    CompanyDashboard.tsx
    CompanyDashboard.module.scss
    CompanyDashboard.stories.tsx
    types.ts
  design-system/
    components/
    context/
    hooks/
    styles/
    tokens/
    utils/
    index.ts
  styles/
    global.scss
  test/
    setupTests.ts
    setupVitest.ts
.storybook/
scripts/
```

## Architecture

The design system is split into small, composable pieces so the public API stays stable while implementations can evolve. Shared UI should be imported from `src/design-system/index.ts` rather than from deep component paths.

Tokens live in JSON and are transformed into SCSS variables by the token generator. Static palette values are available to component styles, while semantic theme values are surfaced as CSS custom properties so light and dark mode can swap at runtime.

The Table component uses a compound API because it keeps the table structure explicit and easy to extend. The app demo uses that API directly so the consumer pattern is realistic rather than synthetic.

Select and Modal are built with accessibility in mind. Select keeps keyboard focus in the control and supports search-driven selection. Modal renders through a portal, traps focus, restores focus on close, and responds to Escape.

The dashboard uses a small amount of local state for filtering, sorting, loading, and modal selection. That keeps the demo easy to reason about while still feeling like a real product surface.

## Storybook

- Storybook is configured with docs and Vitest addons.
- Component stories include interactive examples and realistic state coverage.
- The app dashboard also has a Storybook entry so the full experience can be reviewed in isolation.

## Testing

- Jest covers the existing test suite and any broader application checks.
- Vitest is used for the Storybook addon and lighter-weight component tests.
- React Testing Library and user-event are used for behavior-driven tests.
- Run `npm run test:all` when you want the broadest verification pass.

## Extending The App

To add a new token, update `src/design-system/tokens/tokens.json` and run `npm run tokens:build`.

To add a new component, place it under `src/design-system/components/<name>` and export it from `src/design-system/index.ts`.

To change the dashboard dataset, update `src/app/data/briefs.ts` and keep the `ResearchBrief` type in sync in `src/app/types.ts`.

For larger product surfaces, keep business logic in feature folders under `src/app` or another consumer package and use the design system as the only source of presentational UI.

## Development Notes

- Generated artifacts such as `dist/`, `storybook-static/`, `coverage/`, and `.vitest/` are ignored.
- The project favors clear composition over heavy framework abstractions.
- The dashboard styling is intentionally editorial and warm so it feels closer to Lumerate's site than to a generic SaaS admin panel.

## Tradeoffs

- The Select is custom rather than native, so the component has more code than a simple `<select>`, but it gives a better enterprise UX and supports searching.
- The Table uses render-time composition instead of a heavier data-grid abstraction, which keeps the API readable but leaves virtualization out of scope.
- Theme state is handled in a small provider rather than a global store because the demo only needs light and dark mode.
