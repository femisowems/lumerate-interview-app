# Lumerate Interview App

A production-style React design system and a dashboard demo built on the same codebase.

## What’s included

- A token source of truth in JSON with generated SCSS variables and light/dark semantic theme maps.
- A reusable component library with Button, Input, searchable Select, portal Modal, Tabs, Carousel, compound Table, Badge, Tag, and Spinner.
- A dashboard demo for industry intelligence workflows with search, filters, sorting, row detail modal, loading and empty states, and theme switching.
- Storybook stories with docs, actions, and interaction coverage.
- Jest and Vitest test coverage focused on behavior and accessibility.

## Folder structure

```text
src/
  app/
    data/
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

The design system is split into small, composable pieces so the public API stays stable while implementations can evolve.

Tokens live in JSON and are transformed into SCSS variables by the token generator. Static palette values are available to component styles, while semantic theme values are surfaced as CSS custom properties so light and dark mode can swap at runtime.

The Table component uses a compound API because it keeps the table structure explicit and easy to extend. The app demo uses that API directly so the consumer pattern is realistic rather than synthetic.

Select and Modal are built with accessibility in mind. Select keeps keyboard focus in the control and supports search-driven selection. Modal renders through a portal, traps focus, restores focus on close, and responds to Escape.

## Development notes

- Storybook is configured with docs and vitest addons, and the stories include action and interaction coverage.
- The design system exports live in `src/design-system/index.ts` and should stay the primary import path for shared UI.
- Generated artifacts such as `dist/`, `storybook-static/`, `coverage/`, and `.vitest/` are ignored.

## Commands

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run test`
- `npm run test:vitest`
- `npm run test:all`
- `npm run storybook`
- `npm run storybook:dev`
- `npm run storybook:build`
- `npm run tokens:build`

## Testing approach

- Jest is used for the existing test suite.
- Vitest is available for the Storybook addon and for lighter-weight component tests.
- React Testing Library and user-event are used for behavior-driven checks.

## Scaling notes

Add new tokens to `src/design-system/tokens/tokens.json`, run `npm run tokens:build`, and use the generated SCSS variables or theme values in component styles.

Add new components under `src/design-system/components/<name>` and export them from `src/design-system/index.ts` so they are available everywhere through a clean import path.

For larger product surfaces, keep logic in feature folders under `src/app` or another consumer package and use the design system as the only source of presentational UI.

## Tradeoffs

- The Select is custom rather than native, so the component has more code than a simple `<select>`, but it gives a better enterprise UX and supports searching.
- The Table uses render-time composition instead of a heavier data-grid abstraction, which keeps the API readable but leaves virtualization out of scope.
- Theme state is handled in a small provider rather than a global store because the demo only needs light and dark mode.
