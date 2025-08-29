Streamly — Entertainment Streaming UI

A modern, responsive frontend for browsing and previewing entertainment media. Built with React, TypeScript, and Tailwind CSS. This project is a UI prototype intended for demo and design handoff.

Why this project
- Clean, modular React components for fast iteration
- Tailwind CSS for rapid styling and responsive layouts
- Mocked data so the UI works offline and is easy to demo

Features
- Responsive media grid with cards
- Search bar for filtering titles and genres
- Modal detail view for each media item
- Accessible, mobile-friendly layout

Tech stack
- React + TypeScript
- Vite dev tooling
- Tailwind CSS for styling

Quick start (Windows PowerShell)
1. Install dependencies

```powershell
npm install
```

2. Run development server

```powershell
npm run dev
```

3. Open the app

Open the URL shown in the terminal (usually http://localhost:5173 or a nearby port).

Notes
- This is a frontend prototype. Media playback is mocked; integrate a backend or CDN for real media.
- If you see Tailwind/PostCSS errors after cloning, run `npm install` and ensure `postcss.config.cjs` is present (it is in this repo).

Contributing
- Make a branch, add focused changes, and open a pull request.

License
- MIT — replace or update as needed.
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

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

export default tseslint.config([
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
