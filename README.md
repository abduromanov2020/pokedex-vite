## Pokedex (Vite + React + TypeScript + Tailwind v4)

Responsive web app that lists Pokémon and shows rich details. Uses the public PokeAPI.

### Tech stack
- Vite + React + TypeScript (SWC)
- Tailwind CSS v4 with `@tailwindcss/vite` plugin
- TanStack React Query for data fetching/cache

### Features
- Paginated Pokémon grid
- Type‑colored cards with glass badges and official artwork
- Detail view with header gradient by type, number, badges, tabs
  - Tabs: About, Base Stats, Evolution (placeholder), Moves
- Desktop: right sidebar detail; Mobile: sheet-style modal

### Getting started
1) Install dependencies
```bash
npm install
```

2) Start dev server
```bash
npm run dev
```
Open the URL shown in the terminal (usually `http://localhost:5173`).

### Build & preview
```bash
npm run build
npm run preview
```

### Lint
```bash
npm run lint
```

### Project structure (key files)
```
src/
  App.tsx                   # Layout, grid, pagination, modal/sidebar
  components/
    PokemonCard.tsx        # Type gradient card, image right, badges
    DetailView.tsx         # Header gradient, tabs, centered image
  hooks/
    usePokemon.ts          # React Query hooks
  services/
    pokeapi.ts             # Fetch helpers (list/detail/types)
  ui/
    typeColors.ts          # Type → gradient color map
  main.tsx                 # React Query provider
  index.css                # Tailwind v4 import + Inter font
vite.config.ts             # `@tailwindcss/vite` plugin
```

### Styling
- Tailwind v4 is imported once in `src/index.css`:
```css
@import "tailwindcss";
```
- Vite plugin is enabled in `vite.config.ts`:
```ts
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({ plugins: [react(), tailwindcss()] })
```
- Inter font is loaded via Google Fonts in `src/index.css`.

### Notes & decisions
- PokeAPI has no full‑text search endpoint. Global search was removed for simplicity.
- Evolution tab is a placeholder; implement by fetching species → evolution chain when needed.

### How to test quickly
- Grid renders 24 items/page; use Prev/Next at bottom.
- Click a card:
  - Desktop: detail opens in right panel
  - Mobile (<1024px): sheet modal opens; close with backdrop or the header back/✕

### License
MIT

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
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
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
