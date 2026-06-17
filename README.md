# ChatChouxGotchi 🦔💞🦉

Un Tamagotchi en couple : prends soin de **Choux** (le hérisson) et **Chouette** (le hibou).
Nourris-les, fais-les dormir, joue, fais des guilis… et entretiens l'**amour du couple**.

Site statique **React 18 + TypeScript (strict) + Vite + SCSS**. Aucune image externe :
les personnages sont dessinés en **SVG inline**. Pas de backend — tout l'état est en
`localStorage`.

## 🎮 Concept

- Deux personnages, chacun avec 3 stats : **faim**, **énergie**, **bonheur** (0–100).
- Une stat de couple : **amour**, qui dérive vers le bien-être moyen des deux.
- Actions : 🍎 nourrir, 😴 dormir/réveiller, 🎾 jouer (par perso) ; 🤗 guilis et 💞 crac crac (couple).
- Les stats se dégradent dans le temps (game loop) ; le temps **hors-ligne** est rattrapé au retour.
- Sauvegarde automatique en `localStorage`.

## 🗂️ Structure

```
src/
├─ assets/creatures/   SVG des personnages (Hedgehog, Owl)
├─ components/         StatBar, Creature, ActionBar, LoveMeter, GameScreen
├─ context/            GameContext (Provider + useReducer + persistance + loop)
├─ game/               Logique pure : config, actions, reducer
├─ hooks/              useGame, useCreatureStats, useGameLoop, useLocalStorage, useNow
├─ styles/             SCSS 7-1 simplifiée (abstracts / base / layout / components)
└─ types/              Types stricts du jeu
infra/                 Bicep de la Static Web App
pipelines/             Pipelines Azure DevOps (infra + deploy)
docker/                Image de dev (debug local uniquement)
```

## 🐳 Debug local (Docker, sans Node sur la machine)

Le projet se lance **uniquement en local** via Docker (Docker n'est jamais utilisé
pour le build de prod ni le déploiement).

- Dans VS Code : **`Ctrl+Shift+B`** → lance le conteneur de dev (tâche par défaut).
- Le jeu est servi sur http://localhost:5173 avec hot reload.
- Pour arrêter : tâche **« 🛑 ChatChouxGotchi — Stop (Docker) »**.
- Typecheck dans le conteneur : tâche **« ✅ Typecheck (Docker) »**.

En ligne de commande équivalente :

```bash
docker compose -f docker/docker-compose.yml up --build   # démarrer
docker compose -f docker/docker-compose.yml down          # arrêter
```

> ℹ️ Assure-toi que **Docker Desktop est démarré** (moteur Linux) avant de lancer la tâche.

## ☁️ Déploiement — Azure Static Web Apps

Deux pipelines Azure DevOps **séparées**, dans le resource group existant `rg-minisites`.

### 1. Pipeline Infra — `pipelines/infra-pipeline.yml`

Provisionne la ressource via Bicep (`infra/static-web-app.bicep`), nommée
`swa-chatchouxgotchi`. Idempotente (mode incremental). À lancer une fois, puis à
chaque changement d'infra.

### 2. Pipeline Deploy — `pipelines/deploy-pipeline.yml`

Build l'app (déléguée à **Oryx**, `output_location: dist`) et la déploie sur la SWA
existante. Le **deployment token** est récupéré automatiquement depuis la ressource
(pas de secret à gérer manuellement).

### ⚙️ Avant le premier run

1. Crée une **service connection ARM** dans Azure DevOps (Project settings →
   Service connections) pointant vers l'abonnement contenant `rg-minisites`.
2. Reporte son nom dans la variable `azureServiceConnection` des **deux** pipelines
   (valeur par défaut : `sc-azure-minisites`).
3. Crée les deux pipelines dans Azure DevOps en pointant vers ces fichiers YAML.
4. Lance **Infra** d'abord, puis **Deploy**.

## 🧱 Scripts npm

| Script        | Rôle                                  |
| ------------- | ------------------------------------- |
| `dev`         | Serveur de dev Vite                   |
| `build`       | Typecheck (`tsc -b`) + build Vite     |
| `preview`     | Prévisualise le build                 |
| `typecheck`   | Vérifie les types sans émettre        |
