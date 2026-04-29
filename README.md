# Lumerate Interview App

This repo contains two things built on the same codebase: a production-style React design system and a real dashboard demo that consumes it.

## What is in the repo

- A token source of truth in JSON with generated SCSS variables and light/dark semantic theme maps.
- A reusable component library with Button, Input, searchable Select, portal Modal, compound Table, Badge, Tag, and Spinner.
- A dashboard demo for industry intelligence workflows with search, filters, sorting, row detail modal, loading and empty states, and theme switching.
- Storybook stories for the design system components.
- Jest and React Testing Library tests focused on behavior and accessibility.

## Folder structure

```text
src/
  app/
    data/
    CompanyDashboard.tsx
    CompanyDashboard.module.scss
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
.storybook/
scripts/
```

## Architecture

The design system is split into small, composable pieces so the public API stays stable while the implementation can evolve.

Tokens live in JSON and are transformed into SCSS variables by the token generator. Static palette values are available to component styles, while semantic theme values are surfaced as CSS custom properties so light and dark mode can swap at runtime.

The Table component uses a compound API because it keeps the table structure explicit and easy to extend. The app demo uses that API directly so the consumer pattern is realistic rather than synthetic.

Select and Modal are built with accessibility in mind. Select keeps keyboard focus in the control and supports search-driven selection. Modal renders through a portal, traps focus, restores focus on close, and responds to Escape.

## Tradeoffs

- The Select is custom rather than native, so the component has more code than a simple `<select>`, but it gives a better enterprise UX and supports searching.
- The Table uses render-time composition instead of a heavier data-grid abstraction, which keeps the API readable but leaves virtualization out of scope.
- Theme state is handled in a small provider rather than a global store because the demo only needs light and dark mode.

## How the system scales

Add new tokens to `src/design-system/tokens/tokens.json`, run `npm run tokens:build`, and use the new SCSS variables or theme values in component styles.

Add new components under `src/design-system/components/<name>` and export them from `src/design-system/index.ts` so they are available everywhere through a clean import path.

For larger product surfaces, keep logic in feature folders under `src/app` or another consumer package and use the design system as the only source of presentational UI.

## Commands

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run test`
- `npm run storybook`
- `npm run tokens:build`

## Notes

The demo intentionally uses only the design system for visible UI controls. Layout and business logic stay in the app layer so the component library remains reusable across products.# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
