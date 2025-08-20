# Components Assignment (React + TypeScript + Vite)

A small UI library and demo app built with modern web tooling. It includes two reusable, type-safe React components — `InputField` and `DataTable` — plus light/dark theme support.

This README explains what is inside, how to run it, and how to use the components in simple words with a few helpful technical keywords.

## Tech stack

- React 19 + JSX
- TypeScript (strict mode)
- Vite 7 (fast dev server with HMR)
- Tailwind CSS v4 (via `@tailwindcss/vite`) + CSS Modules
- Vitest + Testing Library (JSDOM) for unit tests
- ESLint 9 for linting

## Quick start

```powershell
npm install
npm run dev
```

Then open the local URL printed by Vite (usually <http://localhost:5173>).

## Scripts

- `npm run dev` — start the Vite dev server with HMR
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build
- `npm run test` — run unit tests once (Vitest)
- `npm run test:watch` — run tests in watch mode
- `npm run lint` — run ESLint

## Project layout

- `src/App.tsx` — demo screen wiring the components together
- `src/index.css` — Tailwind and design tokens (CSS custom properties) + dark mode variant
- `src/components/InputField` — input component (React + CSS Module)
- `src/components/DataTable` — data table (generic/type-safe) + CSS Module
- `src/components/index.ts` — barrel exports
- `src/theme/ThemeToggle.tsx`, `src/theme/useTheme.ts` — theme hook and toggle button (class-based dark mode)
- `src/api/users.ts`, `src/data/users.ts` — simple mock API using in-memory data
- Config: `vite.config.ts`, `eslint.config.js`, `tsconfig.*.json`, `vitest.config.ts`

## Components

### InputField

Flexible, accessible, controlled input. Good defaults, small API.

Key features (technical keywords in brief):

- Variants: `outlined`, `filled`, `ghost`
- Sizes: `sm`, `md`, `lg`
- States: `disabled`, `invalid` (validation), `loading` (spinner)
- Clear button (optional) for quick reset
- Password toggle (show/hide) when `type="password"`
- Label, helper text, and error message
- Accessibility (a11y): associates `label` and `input`, uses `aria-invalid`, `aria-describedby`
- Styled with CSS Modules and design tokens; works in light/dark themes

Core props (simple overview):

- `value`, `onChange` — controlled input
- `label`, `placeholder`, `helperText`, `errorMessage`
- `variant`, `size`, `clearable`
- `type` (`text | password | email | number | search`), `passwordToggle`
- `disabled`, `invalid`, `loading`, `id`, `className`, and other standard input props

Minimal usage:

```tsx
import InputField from './components/InputField'

<InputField
  label="Email"
  placeholder="you@example.com"
  variant="outlined"
  size="md"
  helperText="We'll never share your email."
/>
```

### DataTable

Typed, accessible table with sorting and optional row selection. Designed to be simple and predictable.

Key features:

- Generic/type-safe columns: `Column<T>` (compile-time safety)
- Click-to-sort per column (ascending/descending/none)
- Row selection with a header checkbox (select all), emits `onRowSelect`
- Loading and empty states
- Custom cell renderer via `render`

Core props:

- `data: T[]`
- `columns: Column<T>[]` (keys, titles, `dataIndex`, `sortable`, optional `render`, optional `width`)
- `selectable?: boolean`, `onRowSelect?: (selectedRows: T[]) => void`
- `loading?: boolean`, `emptyMessage?: string`
- `getRowKey?: (row, index) => string`, `className?: string`

Minimal usage:

```tsx
import DataTable from './components/DataTable'

type User = { id: number; name: string; email: string }

const columns: import('./components/DataTable').Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' },
]

<DataTable<User> data={[{ id: 1, name: 'Ada', email: 'ada@example.com' }]} columns={columns} />
```

## Theming and dark mode

- Class-based dark mode: toggled via the `dark` class on the `html` element.
- `src/index.css` defines light/dark design tokens (`--color-*`, `--radius-*`).
- `ThemeToggle` + `useTheme` manage theme persistence with `localStorage` and system preference (`prefers-color-scheme`).
- Tailwind v4 is enabled via the Vite plugin. You can still use utility classes alongside CSS Modules.

## Testing

- Framework: Vitest (JSDOM environment)
- Library: @testing-library/react + user-event
- Tests live next to components: `*.test.tsx`
- To run once:

```powershell
npm run test
```

## Linting and types

- ESLint 9 with TypeScript and React Hooks rules (`eslint.config.js`)
- TypeScript strict mode; app config excludes tests, `tsconfig.test.json` includes them

## Demo data and API

The demo view (`src/App.tsx`) calls `fetchUsers` which filters in-memory data from `src/data/users.ts` with a small delay to feel like a real API.

## Accessibility (a11y)

- InputField uses proper `label` association and ARIA attributes for error/helper text.
- DataTable uses semantic roles and `aria-sort`; the header checkbox supports the "indeterminate" state.

## Ideas for improvements

- Input debounce for the search box
- Column resizing, pagination, and virtualization for large tables
- Keyboard navigation and focus outlines for table rows
- Form integration examples (React Hook Form, Zod)

## Troubleshooting

- Dark mode not toggling: clear `localStorage` key `theme` or click the toggle button again.
- Port in use: Vite picks another port; check the terminal output.
- Styles look off: ensure `@tailwindcss/vite` is installed and `index.css` is included by `src/main.tsx`.
- ESLint errors about unused vars: remove unused imports/vars or adjust rules in `eslint.config.js`.

---

For a quick reference example, open `src/App.tsx`. It shows `InputField`, `DataTable`, and the theme toggle working together.
