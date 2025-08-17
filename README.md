# Mon projet React

Cette application React permet d'ajouter des noms, de les afficher un en dessous de l'autre et de les enregistrer dans le localStorage.

## Fonctionnalités

- Saisie d'un nom via un champ texte
- Ajout du nom à une liste affichée verticalement
- Enregistrement de la liste des noms dans le localStorage

## Utilisation

1. Saisissez un nom dans le champ prévu
2. Cliquez sur "Ajouter" pour l'ajouter à la liste
3. Cliquez sur "Enregistrer dans le localStorage" pour sauvegarder la liste

## Démarrer le projet

```bash
npm install
npm run dev
```

## Structure principale

- `src/App.tsx` : Composant principal avec la logique d'ajout et d'enregistrement des noms
- `public/` : Fichiers statiques
- `vite.config.ts` : Configuration Vite

---

Ce projet utilise React, TypeScript et Vite.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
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
