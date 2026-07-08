/**
 * Constantes d'équilibrage du jeu.
 * Toutes les durées sont en millisecondes, toutes les stats en points (0..100).
 */

import type {
  AdultVariant,
  CreatureId,
  GameActionType,
  LifeStage,
  StatKey,
} from '@/types/game';

export const SAVE_VERSION = 10;
export const STORAGE_KEY = 'chatchouxgotchi:save:v10';

/** Bornes des stats. */
export const STAT_MIN = 0;
export const STAT_MAX = 100;

/** Intervalle du game loop (tick). 5 s en dev → ressenti vivant sans être brutal. */
export const TICK_INTERVAL_MS = 5_000;

/**
 * Decay par seconde réelle, par stat.
 * On exprime par seconde puis on multiplie par le temps écoulé (gère l'offline).
 */
// Rythme « Tamagotchi » : une stat pleine se vide en ~3 h (10 800 s).
export const DECAY_PER_SECOND: Record<StatKey, number> = {
  hunger: 0.0093, // ~3 h
  energy: 0.0067, // ~4 h (un peu plus lent)
  happiness: 0.0079, // ~3,5 h
  health: 0.0028, // ~10 h : la santé baisse lentement d'elle-même
};

/** Seuil de stat « au plancher » qui met la santé en danger. */
export const HEALTH_DANGER_THRESHOLD = 15;
/** Decay de santé additionnel par seconde, par stat critique (faim/énergie basses). */
export const HEALTH_PENALTY_PER_SECOND = 0.01;

// --- Maux passagers (saleté & maladie) -------------------------------------

/** Probabilité par seconde qu'une saleté apparaisse (si pas déjà sale).
 *  ~1/3600 ⇒ en moyenne une saleté par heure de présence. */
export const DIRT_APPEAR_PER_SECOND = 1 / 3600;
/** Probabilité de base par seconde de tomber malade (si sain). ~1/14400 ⇒ ~1/4 h. */
export const SICK_APPEAR_PER_SECOND = 1 / 14_400;
/** Multiplicateur de risque de maladie quand la santé est basse (≤ seuil). */
export const SICK_LOW_HEALTH_MULTIPLIER = 4;
/** Seuil de santé basse qui augmente le risque de maladie. */
export const SICK_HEALTH_THRESHOLD = 40;
/** Nombre de doses de soin nécessaires pour guérir une maladie. */
export const SICK_DOSES_REQUIRED = 3;

/** Decay de bonheur additionnel par seconde quand le personnage est sale. */
export const DIRTY_HAPPINESS_PENALTY_PER_SECOND = 0.01;
/** Decay de santé additionnel par seconde quand le personnage est malade. */
export const SICK_HEALTH_PENALTY_PER_SECOND = 0.02;
/** Les soins (gains d'action) sont moins efficaces quand le perso est malade. */
export const SICK_GAIN_FACTOR = 0.5;

/** Quand un personnage dort, l'énergie remonte au lieu de descendre. */
export const SLEEP_ENERGY_REGEN_PER_SECOND = 1.2;
/** Le bonheur se dégrade très lentement pendant le sommeil. */
export const SLEEP_HAPPINESS_DECAY_FACTOR = 0.15;
/** La faim se dégrade très lentement pendant le sommeil (métabolisme au repos). */
export const SLEEP_HUNGER_DECAY_FACTOR = 0.15;

/** L'amour du couple dérive doucement (modèle « actions + dérive atténuée »).
 *  Plus faible qu'avant : l'essentiel de l'amour vient désormais des actions. */
export const LOVE_DRIFT_PER_SECOND = 0.0008;

/** Pénalité d'amour par seconde si un personnage est négligé (bonheur critique). */
export const LOVE_NEGLECT_PENALTY_PER_SECOND = 0.004;

/** Seuils d'amour déterminant le statut du couple (une fois établi). */
export const COUPLE_STATUS_THRESHOLDS = {
  inseparable: 80,
  close: 50,
} as const;

/** Plafond de temps offline pris en compte (24 h) pour éviter un reset brutal. */
export const MAX_OFFLINE_MS = 24 * 60 * 60 * 1000;

/** Gains appliqués par action sur les stats individuelles. */
export const ACTION_STAT_GAINS: Partial<
  Record<GameActionType, Partial<Record<StatKey, number>>>
> = {
  feedMeal: { hunger: 35, happiness: 4, health: 3 },
  feedTreat: { happiness: 18, hunger: 8 },
  play: { happiness: 25, energy: -10, hunger: -5 },
  clean: { happiness: 8 },
  heal: { health: 15 },
  praise: { happiness: 15 },
  comfort: { happiness: 12, energy: 4 },
  // Stade étudiant
  goToESIGELEC: { energy: -15, health: 5, happiness: 8 },
  playStardew: { happiness: 30, energy: -8 },
  // Actions couple
  tickle: { happiness: 20 },
  playTogether: { happiness: 18, energy: -8 },
  goToRestaurant: { happiness: 28, hunger: 30, energy: -5 },
  goOnDate: { happiness: 35, energy: -10 },
  watchMovie: { happiness: 22, energy: 8 },
};

/** Boost d'amour du couple par action. */
export const ACTION_LOVE_GAIN: Record<GameActionType, number> = {
  feedMeal: 3,
  feedTreat: 2,
  sleep: 2,
  play: 6,
  clean: 2,
  heal: 4,
  praise: 4,
  comfort: 5,
  goToESIGELEC: 0,
  playStardew: 0,
  tickle: 10,
  cuddle: 20,
  playTogether: 12,
  goToRestaurant: 18,
  goOnDate: 22,
  watchMovie: 14,
};

/** Cooldowns (ms) pour limiter le spam de certaines actions. */
export const ACTION_COOLDOWN_MS: Partial<Record<GameActionType, number>> = {
  feedTreat: 6_000,
  praise: 5_000,
  goToESIGELEC: 20_000,
  playStardew: 15_000,
  tickle: 8_000,
  cuddle: 30_000,
  playTogether: 12_000,
  goToRestaurant: 60_000,
  goOnDate: 45_000,
  watchMovie: 30_000,
};

// --- Friandises & discipline douce -----------------------------------------

/** Fenêtre (ms) durant laquelle on compte les friandises récentes (abus). */
export const TREAT_WINDOW_MS = 10 * 60 * 1000; // 10 min
/** Nombre de friandises dans la fenêtre au-delà duquel la santé baisse. */
export const TREAT_ABUSE_THRESHOLD = 3;
/** Pénalité de santé par friandise au-delà du seuil. */
export const TREAT_ABUSE_HEALTH_PENALTY = 8;

/** Seuil de bonheur en-dessous duquel le personnage est « négligé ». */
export const NEGLECT_HAPPINESS_THRESHOLD = 20;
/** Durée cumulée de négligence (ms) avant l'état grognon. */
export const NEGLECT_GRUMPY_MS = 20 * 60 * 1000; // 20 min
/** Durée cumulée de négligence (ms) avant la déprime (réversible). */
export const NEGLECT_DEPRESSED_MS = 2 * 60 * 60 * 1000; // 2 h
/** Durée cumulée de négligence (ms) avant le départ en vacances. */
export const NEGLECT_VACATION_MS = 8 * 60 * 60 * 1000; // 8 h

/** Métadonnées d'affichage des personnages. */
export const CREATURE_META: Record<CreatureId, { name: string; emoji: string }> = {
  hedgehog: { name: 'Choupisson', emoji: '🦔' },
  owl: { name: 'ChatChoux', emoji: '🦉' },
};

// --- Cycle de vie & évolution ----------------------------------------------

/** Durée passée dans chaque stade avant de passer au suivant (ms).
 *  `adult` = stade final (pas de durée). Rythme « démo-friendly » en heures.
 *  Le stade `student` n'a pas de durée fixe : la progression vers adulte est
 *  conditionnée par une action (goToESIGELEC ou playStardew). */
export const STAGE_DURATIONS_MS: Record<Exclude<LifeStage, 'adult' | 'student'>, number> = {
  egg: 10 * 60 * 1000, // ~10 min avant l'éclosion
  baby: 2 * 60 * 60 * 1000, // ~2 h
  child: 6 * 60 * 60 * 1000, // ~6 h
};

/** Ordre des stades pour la progression. */
export const STAGE_ORDER: LifeStage[] = ['egg', 'baby', 'child', 'student', 'adult'];

/** Le decay est plus rapide au stade bébé (plus fragile / demande d'attention). */
export const STAGE_DECAY_MULTIPLIER: Record<LifeStage, number> = {
  egg: 0, // l'œuf ne décline pas
  baby: 1.6,
  child: 1.15,
  student: 1.2, // un peu plus stressé qu'un adulte
  adult: 1,
};

/** Seuils de bonheur cumulé (à l'âge adulte) déterminant la variante.
 *  >= bon ⇒ A (épanoui) ; >= moyen ⇒ B ; sinon ⇒ C. */
export const ADULT_VARIANT_THRESHOLDS: { variant: AdultVariant; minHappiness: number }[] = [
  { variant: 'A', minHappiness: 70 },
  { variant: 'B', minHappiness: 45 },
  { variant: 'C', minHappiness: 0 },
];

/** Constante de lissage de la moyenne mobile du bonheur cumulé (par tick). */
export const HAPPINESS_ACCUM_ALPHA = 0.02;
