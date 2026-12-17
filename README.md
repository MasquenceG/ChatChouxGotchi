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

La stat de **couple** — l'**amour** (0–100) — évolue via les activités communes et dérive doucement avec le bien-être global.

### Sommeil

Quand un personnage dort, seule l'énergie remonte. La faim et le bonheur déclinent très lentement (×0.15) — **ils passent la nuit sans drame**.

### Cycle de vie

Chaque personnage naît sous forme d'œuf et évolue avec le temps :

```
🥚 Œuf (~10 min)  →  👶 Bébé (~2 h)  →  🧒 Jeune (~6 h)  →  🎓 Étudiant ESIGELEC  →  🧑 Adulte
```

- **Œuf** : ne se dégrade pas, attend patiemment.
- **Bébé** : plus fragile (decay ×1.6).
- **Jeune** : decay modéré (×1.15).
- **Étudiant ESIGELEC** : stade spécial — pas de durée fixe. Pour passer adulte, il faut accomplir au moins **une action de déblocage** :
  - 🏫 **Aller à l'ESIGELEC** (+santé, −énergie) — l'effort des études
  - 🌱 **Jouer à Stardew Valley** (+bonheur, −énergie) — l'équilibre étudiant
- **Adulte** : stade final, **3 variantes visuelles** selon le bonheur cumulé pendant la croissance :
  - **A** (épanoui) — bonheur moyen ≥ 70
  - **B** (serein) — bonheur moyen ≥ 45
  - **C** (mélancolique) — en dessous

### Soins individuels

| Action | Effet |
|--------|-------|
| 🍽️ Repas | +35 faim, +4 bonheur, +3 santé |
| 🍬 Friandise | +18 bonheur, +8 faim — mais abus (>3 en 10 min) → santé baisse |
| 😴 Dodo / ☀️ Réveil | Bascule le sommeil : énergie remonte, faim et bonheur déclinent ×0.15 |
| 🎾 Jouer | +25 bonheur, −10 énergie, −5 faim |
| 🚿 Nettoyer | Enlève la saleté, +8 bonheur |
| 💊 Soigner | Réduit les doses de maladie (3 doses pour guérir) |
| 🌟 Féliciter | +15 bonheur (cooldown 5 s) |
| 🤗 Réconforter | +12 bonheur, +4 énergie — réveille d'une déprime ou rappelle d'un départ en vacances |
| 🏫 Aller à l'ESIGELEC | +5 santé, +8 bonheur, −15 énergie *(stade étudiant uniquement — débloque adulte)* |
| 🌱 Jouer à Stardew | +30 bonheur, −8 énergie *(stade étudiant uniquement — débloque adulte)* |

### Maux passagers

- **Saleté** 💩 : apparaît aléatoirement (~1/h). Pénalise le bonheur. Nettoyer pour l'enlever.
- **Maladie** 🤒 : apparaît plus rarement (~1/4 h), davantage si la santé est basse. Accélère le decay de santé et réduit l'efficacité des soins. Nécessite 3 doses de soin.

### Activités du couple 💞 (déblocables)

Le couple se forme automatiquement quand les **deux personnages sont adultes**. Jusqu'ici, le bouton d'activités reste verrouillé.

Une fois établi, un **menu modal dédié** ouvre toutes les activités :

| Activité | Effet |
|----------|-------|
| 🍽️ Sortie resto | +28 bonheur × 2, +30 faim × 2, +18 amour |
| 🌳 Activité ensemble | +35 bonheur × 2, +22 amour |
| 🎬 Soirée film | +22 bonheur × 2, +8 énergie × 2, +14 amour |
| 🪀 Jouer ensemble | +18 bonheur × 2, +12 amour |
| 🤗 Guilis à ChatChoux | +20 bonheur (ChatChoux uniquement), +10 amour |
| 💞 Crac crac | +20 amour, pluie de cœurs 💖 |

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
│  ├─ stages/           SVG dédiés (Egg, Baby, Child, Student, AdultA/B/C) × 2 persos
│  └─ CreatureSprite.tsx  sélecteur (id, stade, variante, humeur) → SVG
├─ components/
│  ├─ Creature/         carte personnage + état
│  ├─ CareActions/      boutons de soin individuels (incl. actions étudiantes)
│  ├─ CoupleMenu/       bouton + modal dédié aux activités du couple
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

> **Astuce debug** : pour accélérer l'évolution des stades, réduis temporairement `STAGE_DURATIONS_MS` dans [src/game/config.ts](src/game/config.ts).

---

## 🌐 Déploiement — GitHub Pages

En ligne sur **https://masquenceg.github.io/ChatChouxGotchi/**, publié par `.github/workflows/deploy-pages.yml` à chaque push sur `master` : build Vite avec `BASE_PATH=/ChatChouxGotchi/` (base `/` par défaut, en local comme sur Azure).

## ☁️ Déploiement — Azure Static Web Apps

Deux pipelines Azure DevOps dans le resource group `rg-minisites`.

### Pipeline Infra — `pipelines/infra-pipeline.yml`

`trigger: none`. Provisionne la ressource via Bicep (`infra/static-web-app.bicep`), nommée `chatchouxgotchi`.
Idempotente (mode incremental). À lancer une fois, puis à chaque changement d'infra.

### Pipeline Deploy — `pipelines/deploy-pipeline.yml`

Se déclenche automatiquement sur push `master`. Build l'app (délégué à **Oryx**, `output_location: dist`) et la déploie. Le deployment token est récupéré automatiquement depuis la ressource (pas de secret à gérer).

### Avant le premier run

1. Crée une **service connection ARM** dans Azure DevOps (Project settings → Service connections)
   pointant vers l'abonnement contenant `rg-minisites`.
2. Vérifie que son nom est `rg-minisites` dans les deux pipelines (ou adapte la variable).
3. Lance **Infra** d'abord, puis **Deploy**.

---

## 🧱 Scripts npm

| Script | Rôle |
|--------|------|
| `dev` | Serveur de dev Vite |
| `build` | Typecheck (`tsc -b`) + build Vite |
| `preview` | Prévisualise le build |
| `typecheck` | Vérifie les types sans émettre |
