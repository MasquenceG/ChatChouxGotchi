# CLAUDE.md

Guide pour Claude Code dans ce dépôt.

## Le projet

ChatChouxGotchi : Tamagotchi en couple (Choupisson 🦔 et ChatChoux 🦉). Site statique React 18 + TypeScript strict + Vite + SCSS, personnages en SVG inline, sans backend : tout l'état est en `localStorage` (clé `chatchouxgotchi:save:v10`, voir `src/game/config.ts`). Le détail du gameplay est dans `README.md`.

## Environnement

Pas de Node sur la machine : tout passe par Docker.

- Dev (HMR) : `docker compose -f docker/docker-compose.yml up --build` → http://localhost:5173 (tâche VS Code `Ctrl+Shift+B`).
- Build/typecheck ponctuel : `docker run --rm -v "${PWD}:/app" -v /app/node_modules -w /app node:20-alpine sh -c "npm ci && npm run build"`.
- Pas de suite de tests : la vérification, c'est `npm run build` (`tsc -b && vite build`) plus des essais en jeu.

## Architecture

- `src/game/` : logique pure (config, reducer, actions, stades, maux, événements, sélecteurs, mini-jeux).
- `src/context/` : `GameContext` (Provider + `useReducer` + persistance + boucle de jeu).
- `src/hooks/`, `src/components/`, `src/assets/creatures/` (SVG par stade), `src/styles/` (SCSS 7-1 simplifiée), `src/types/`.
- Changer la forme de la sauvegarde implique de changer la clé versionnée ou de prévoir une migration : ne pas casser les parties existantes sans le décider.

## Déploiement

- **GitHub Pages** (repo `MasquenceG/ChatChouxGotchi`, public) : `.github/workflows/deploy-pages.yml` build à chaque push sur `master` avec `BASE_PATH=/ChatChouxGotchi/` → https://masquenceg.github.io/ChatChouxGotchi/.
- **Azure** (historique) : Static Web App `chatchouxgotchi` dans `rg-minisites`, via `pipelines/infra-pipeline.yml` et `pipelines/deploy-pipeline.yml` (Azure DevOps).
- Règle de base : `vite.config.ts` lit `base` dans `BASE_PATH` (`/` par défaut). Ne jamais coder en dur une URL absolue vers un fichier de `public/` : préfixer avec `import.meta.env.BASE_URL`. Tous les sites `masquenceg.github.io` partagent la même origine : clés `localStorage` toujours préfixées, jamais de `localStorage.clear()`.

## Docs

À chaque changement, tenir à jour `README.md`, `ROADMAP.md` et `CHANGELOG.md` dans le même commit.
