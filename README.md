
# Pokémon Explorer

A React application that fetches data from the PokeAPI and allows users to search and filter through Pokémon.

## Features

- Displays the first 150 Pokémon in a responsive card layout
- Shows Pokémon name, image, types, and ID number
- Allows filtering by name via search input
- Allows filtering by Pokémon type
- Responsive design for both desktop and mobile
- Proper loading, error, and empty states

## Technologies Used

- React with TypeScript
- React Hooks for state management
- Fetch API for data fetching
- TailwindCSS for styling
- Vite for fast development and building

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```
   bun install
   ```
3. Start the development server:
   ```
   bun run dev
   ```
4. Open your browser to `http://localhost:5173`

## API

This project uses the [PokeAPI](https://pokeapi.co/), a free and open RESTful API for Pokémon data.

## Project Structure

- `src/components/` - React components
- `src/services/` - API service functions
- `src/types.ts` - TypeScript type definitions

## Component Breakdown

- **Header**: Contains the app title and API attribution
- **SearchBar**: Input field for filtering Pokémon by name
- **TypeFilter**: Dropdown for filtering Pokémon by type
- **PokemonList**: Container for displaying the filtered Pokémon cards
- **PokemonCard**: Individual card displaying a Pokémon's information

## License

MIT
=======
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```
