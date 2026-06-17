# ChatChouxGotchi 🦔💞🦉

Un Tamagotchi en couple : prends soin de **Choupisson** 🦔 (le hérisson) et **ChatChoux** 🦉 (le hibou).
Nourris-les, soigne-les, fais-les évoluer… et entretiens l'**amour du couple**.

Site statique **React 18 + TypeScript (strict) + Vite + SCSS**. Aucune image externe :
les personnages sont dessinés en **SVG inline** par stade de vie. Pas de backend — tout
l'état est en `localStorage`.

---

## 🎮 Gameplay

### Stats par personnage (0–100)

| Stat | Description |
|------|-------------|
| 🍎 Faim | Se vide en ~3 h. Nourrir avec un repas ou une friandise. |
| ⚡ Énergie | Se vide en ~4 h. Mettre au dodo pour récupérer. |
| 😊 Bonheur | Se vide en ~3,5 h. Jouer, féliciter, réconforter. |
| ❤️ Santé | Baisse lentement (~10 h). Accélère si faim/énergie au plancher. Guérir les maladies. |

La stat de **couple** — l'**amour** (0–100) — évolue via les actions communes et dérive doucement avec le bien-être global.

### Cycle de vie

Chaque personnage naît sous forme d'œuf et évolue avec le temps :

```
🥚 Œuf  →  👶 Bébé (~2 h)  →  🧒 Enfant (~6 h)  →  🧑 Adulte
```

Au passage adulte, **3 variantes visuelles** selon le bonheur cumulé :
- **A** (épanoui) — bonheur moyen ≥ 70
- **B** (serein) — bonheur moyen ≥ 45
- **C** (mélancolique) — en-dessous

> L'œuf ne se dégrade pas ; le bébé est plus fragile (decay ×1.6).

### Soins individuels

| Action | Effet |
|--------|-------|
| 🍽️ Repas | +35 faim, +4 bonheur, +3 santé |
| 🍬 Friandise | +18 bonheur, +8 faim — mais abus (>3 en 10 min) → santé baisse |
| 😴 Dodo | Met en veille : énergie remonte × régénération, bonheur décline moins vite |
| 🎾 Jouer | +25 bonheur, −10 énergie, −5 faim |
| 🚿 Nettoyer | Enlève la saleté, +8 bonheur |
| 💊 Soigner | Réduit les doses de maladie (3 doses pour guérir) |
| 🌟 Féliciter | +15 bonheur (cooldown 5 s) |
| 🤗 Réconforter | +12 bonheur, +4 énergie — réveille d'une déprime ou rappelle d'un départ en vacances |

### Maux passagers

- **Saleté** 🟫 : apparaît aléatoirement (~1/h). Pénalise le bonheur. Nettoyer pour l'enlever.
- **Maladie** 🤒 : apparaît plus rarement (~1/4 h), davantage si la santé est basse. Accélère le decay de santé et réduit l'efficacité des soins. Nécessite 3 doses de soin.

### Actions de couple (déblocables)

Le couple se forme automatiquement quand les **deux personnages sont adultes**. Jusqu'à là, les actions communes sont verrouillées.

| Action | Effet |
|--------|-------|
| 😄 Jouer ensemble | +18 bonheur chacun, −8 énergie, +12 amour |
| 💞 Câlin (crac crac) | +20 amour, animation cœurs 💖 |

**Statuts du couple** (selon le niveau d'amour) :
- 🔒 Verrouillé (pas encore adultes)
- 💔 Distants (amour < 50)
- 💛 Proches (amour ≥ 50)
- 💞 Inséparables (amour ≥ 80)

### Mini-jeux

Deux mini-jeux donnent **bonheur**, **amour** (si couple établi) et **pièces** 🪙 :

- **Gauche ou Droite ?** — devine la direction en 5 manches rapides.
- **Memory** — retrouve les 4 paires de sprites 🦔 🦉 💞 🌸.

### Événements de date

Des bandeaux festifs apparaissent automatiquement selon la date système :

| Date | Événement |
|------|-----------|
| 14 février | ❤️ Saint-Valentin |
| 25 décembre | 🎄 Noël |
| Anniversaire du couple | 💍 Date d'établissement du couple |

### Fin de vie bienveillante

Il n'y a **jamais de mort** — le jeu reste doux :

1. **Grognon** 😤 — après 20 min de négligence : animation contrariée, réversible par soin.
2. **Déprimé** 😢 — après 2 h de négligence cumulée : personnage terne et immobile. Un réconfort suffit.
3. **Parti en vacances** 🏝️ — après 8 h de négligence extrême : écran de départ. Un `réconforter` le ramène (+30 bonheur).

### Rattrapage hors-ligne

Les stats se dégradent même navigateur fermé. Au retour, le jeu rattrape le temps écoulé (plafonné à 24 h) grâce au timestamp `lastTick` sauvegardé.

---

## 🗂️ Structure du projet

```
src/
├─ assets/creatures/
│  ├─ stages/           SVG dédiés (Egg, Baby, Child, AdultA/B/C) × 2 persos
│  └─ CreatureSprite.tsx  sélecteur (id, stade, variante, humeur) → SVG
├─ components/
│  ├─ Creature/         carte personnage + état
│  ├─ CareActions/      boutons de soin individuels
│  ├─ ActionBar/        actions de couple
│  ├─ LoveMeter/        barre d'amour + statut
│  ├─ Modal/            overlay accessible (focus trap, Échap)
│  ├─ minigames/        MinigameHost + GuessDirection + MemoryMatch + MinigameBar
│  ├─ CoupleEvent/      modal « amour maximal »
│  ├─ EventBanner/      bandeau événement de date
│  └─ VacationScreen/   écran « parti en vacances »
├─ context/             GameContext (Provider + useReducer + persistance + loop)
├─ game/                Logique pure : config, reducer, actions, stages, ailments, events, selectors, minigames
├─ hooks/               useGame, useCreatureStats, useCoupleStatus, useSpecialEvent, useGameLoop…
├─ styles/              SCSS 7-1 simplifiée (abstracts / base / layout / components)
└─ types/               Types stricts (game, minigame, events)
infra/                  Bicep de la Static Web App
pipelines/              Pipelines Azure DevOps (infra + deploy)
docker/                 Image de dev (debug local uniquement)
```

---

## 🐳 Debug local (Docker)

Le projet se lance en local via Docker — aucune installation Node requise sur la machine.

- Dans VS Code : **`Ctrl+Shift+B`** → lance le conteneur de dev (hot reload).
- Jeu servi sur **http://localhost:5173**.
- Pour arrêter : tâche **« 🛑 ChatChouxGotchi — Stop (Docker) »**.
- Typecheck : tâche **« ✅ Typecheck (Docker) »**.

```bash
docker compose -f docker/docker-compose.yml up --build   # démarrer
docker compose -f docker/docker-compose.yml down          # arrêter
```

> Assure-toi que **Docker Desktop est démarré** (moteur Linux) avant de lancer la tâche.

---

## ☁️ Déploiement — Azure Static Web Apps

Deux pipelines Azure DevOps **séparées**, `trigger: none`, dans le resource group `rg-minisites`.

### Pipeline Infra — `pipelines/infra-pipeline.yml`

Provisionne la ressource via Bicep (`infra/static-web-app.bicep`), nommée `chatchouxgotchi`.
Idempotente (mode incremental). À lancer une fois, puis à chaque changement d'infra.

### Pipeline Deploy — `pipelines/deploy-pipeline.yml`

Build l'app (délégué à **Oryx**, `output_location: dist`) et la déploie. Le deployment
token est récupéré automatiquement depuis la ressource (pas de secret à gérer).

### Avant le premier run

1. Crée une **service connection ARM** dans Azure DevOps (Project settings → Service connections)
   pointant vers l'abonnement contenant `rg-minisites`.
2. Vérifie que son nom est `sc-minisites` dans les deux pipelines (ou adapte la variable).
3. Lance **Infra** d'abord, puis **Deploy**.

---

## 🧱 Scripts npm

| Script | Rôle |
|--------|------|
| `dev` | Serveur de dev Vite |
| `build` | Typecheck (`tsc -b`) + build Vite |
| `preview` | Prévisualise le build |
| `typecheck` | Vérifie les types sans émettre |
