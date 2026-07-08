/**
 * Types stricts du jeu ChatChouxGotchi.
 * Tout l'état du jeu est sérialisable (localStorage).
 */

/** Identifiant des deux personnages. */
export type CreatureId = 'hedgehog' | 'owl';

/** Stades de vie d'un personnage. */
export type LifeStage = 'egg' | 'baby' | 'child' | 'student' | 'adult';

/** Variantes d'apparence adulte (selon la qualité des soins reçus). */
export type AdultVariant = 'A' | 'B' | 'C';

/** Niveau de complicité du couple (dérivé de l'amour, ou verrouillé). */
export type CoupleStatus = 'locked' | 'distant' | 'close' | 'inseparable';

/** Les stats individuelles d'un personnage. Valeurs bornées 0..100. */
export interface CreatureStats {
  /** Faim : 100 = repu, 0 = affamé. */
  hunger: number;
  /** Énergie : 100 = en forme, 0 = épuisé. */
  energy: number;
  /** Bonheur : 100 = ravi, 0 = triste. */
  happiness: number;
  /** Santé : 100 = en pleine forme, 0 = mal en point. Baisse seule lentement,
   *  et plus vite si la faim ou l'énergie sont au plancher. */
  health: number;
}

/** Clés de stats individuelles, utiles pour itérer (barres, decay…). */
export type StatKey = keyof CreatureStats;

/** Maux passagers d'un personnage (saleté, maladie). */
export interface Ailment {
  /** Une saleté est-elle présente ? (fait baisser le bonheur si ignorée). */
  dirty: boolean;
  /** 0 = sain ; > 0 = malade, nombre de doses de soin restantes. */
  sickDosesLeft: number;
}

/** État complet d'un personnage. */
export interface Creature {
  id: CreatureId;
  /** Nom affiché. */
  name: string;
  /** Emoji de référence (fallback / accessibilité). */
  emoji: string;
  stats: CreatureStats;
  /** Le personnage dort-il ? (modifie le decay et l'UI). */
  asleep: boolean;
  /** Maux passagers (saleté, maladie). */
  ailment: Ailment;
  /** Stade de vie courant. */
  stage: LifeStage;
  /** Timestamp (ms) d'entrée dans le stade courant (évolution temporelle). */
  stageSince: number;
  /** Bonheur moyen cumulé (moyenne mobile) — détermine la variante adulte. */
  happinessAccum: number;
  /** Variante d'apparence une fois adulte (null avant). */
  adultVariant: AdultVariant | null;
  /** Timestamps (ms) des friandises récentes — l'abus dégrade la santé. */
  treatGivenAt: number[];
  /** Au stade étudiant : a-t-il accompli au moins une action de déblocage
   *  (goToESIGELEC ou playStardew) ? Condition nécessaire pour passer adulte. */
  studentUnlocked: boolean;
  /** Durée cumulée (ms) de négligence (bonheur critique). Sert à la discipline douce. */
  neglectMs: number;
  /** État « grognon » (discipline adoucie) : ramené par comfort/praise. */
  grumpy: boolean;
  /** Déprime (négligence prolongée) : visuel terne, réversible par les soins. */
  depressed: boolean;
  /** Parti en vacances (négligence extrême) : revient au prochain soin attentionné. */
  onVacation: boolean;
}

/** Toutes les actions déclenchables par le joueur. */
export type GameActionType =
  | 'feedMeal' // repas : comble surtout la faim
  | 'feedTreat' // friandise : booste le bonheur, mais abus → santé baisse
  | 'sleep' // endormir / réveiller un personnage
  | 'play' // jouer avec un personnage
  | 'clean' // nettoyer la saleté d'un personnage
  | 'heal' // administrer une dose de soin à un personnage malade
  | 'praise' // féliciter : bonheur + un peu d'amour
  | 'comfort' // réconforter un personnage négligé (enlève l'état grognon)
  | 'goToESIGELEC' // stade étudiant : aller à l'école → énergie/santé, débloque adulte
  | 'playStardew' // stade étudiant : jouer à Stardew → bonheur, débloque adulte
  | 'tickle' // guilis (les deux ensemble)
  | 'cuddle' // crac crac (les deux ensemble) 💞
  | 'playTogether' // jouer ensemble (les deux)
  | 'goToRestaurant' // couple : sortie resto → bonheur + amour
  | 'goOnDate' // couple : activité commune → bonheur + amour
  | 'watchMovie'; // couple : soirée film → énergie + amour

/** Cible d'une action : un personnage précis, ou le couple. */
export type ActionTarget = CreatureId | 'couple';

/** État global du jeu, persisté tel quel. */
export interface GameState {
  /** Version du schéma de sauvegarde, pour migrations futures. */
  version: number;
  hedgehog: Creature;
  owl: Creature;
  /** Amour du couple : 0..100. */
  love: number;
  /** Couple établi (débloqué quand les deux sont adultes). */
  coupleEstablished: boolean;
  /** L'événement « amour au maximum » a-t-il déjà été montré ? */
  loveMaxedAck: boolean;
  /** Anniversaire du couple au format 'MM-DD' (fixé à l'établissement). */
  coupleAnniversary: string | null;
  /** Ids d'événements de date déjà acquittés (clé = `${eventKind}:${YYYY-MM-DD}`). */
  acknowledgedEvents: string[];
  /** Monnaie virtuelle (gagnée via mini-jeux ; usage boutique en V2). */
  currency: number;
  /** Timestamp (ms) du dernier tick appliqué — sert au decay hors-ligne. */
  lastTick: number;
  /** Cooldowns par action (timestamp ms de fin de cooldown). */
  cooldowns: Partial<Record<GameActionType, number>>;
}

/** Source d'aléa injectable (déterministe en test). Renvoie [0, 1). */
export type Rng = () => number;

/** Récompense d'un mini-jeu (bonheur/amour/monnaie). */
export interface MinigameRewardPayload {
  happiness: number;
  love: number;
  currency: number;
}

/** Action du reducer. */
export type GameDispatchAction =
  | { type: 'ACTION'; action: GameActionType; target: ActionTarget; now: number }
  | { type: 'TICK'; now: number; rng?: Rng }
  | { type: 'FINISH_MINIGAME'; reward: MinigameRewardPayload; now: number }
  | { type: 'ACK_LOVE_MAXED' }
  | { type: 'ACK_EVENT'; id: string; now: number }
  | { type: 'RESET' }
  | { type: 'HYDRATE'; state: GameState };
