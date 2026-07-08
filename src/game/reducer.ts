/**
 * Logique pure du jeu. Aucun effet de bord : entrée = (state, action), sortie = state.
 * Cela rend la logique testable et déterministe.
 */

import {
  ACTION_COOLDOWN_MS,
  ACTION_LOVE_GAIN,
  ACTION_STAT_GAINS,
  CREATURE_META,
  DECAY_PER_SECOND,
  DIRTY_HAPPINESS_PENALTY_PER_SECOND,
  HEALTH_DANGER_THRESHOLD,
  HEALTH_PENALTY_PER_SECOND,
  LOVE_DRIFT_PER_SECOND,
  LOVE_NEGLECT_PENALTY_PER_SECOND,
  MAX_OFFLINE_MS,
  SLEEP_HUNGER_DECAY_FACTOR,
  NEGLECT_DEPRESSED_MS,
  NEGLECT_GRUMPY_MS,
  NEGLECT_HAPPINESS_THRESHOLD,
  NEGLECT_VACATION_MS,
  SAVE_VERSION,
  SICK_GAIN_FACTOR,
  SICK_HEALTH_PENALTY_PER_SECOND,
  TREAT_ABUSE_HEALTH_PENALTY,
  TREAT_ABUSE_THRESHOLD,
  TREAT_WINDOW_MS,
  SLEEP_ENERGY_REGEN_PER_SECOND,
  SLEEP_HAPPINESS_DECAY_FACTOR,
  STAT_MAX,
  STAT_MIN,
  TICK_INTERVAL_MS,
} from '@/game/config';
import { freshAilment, isSick, rollAilments } from '@/game/ailments';
import { accumulateHappiness, advanceStage, stageDecayMultiplier } from '@/game/stages';
import { bothAdult, someoneNeglected } from '@/game/selectors';
import { monthDay } from '@/game/events';
import type {
  ActionTarget,
  Creature,
  CreatureId,
  CreatureStats,
  GameActionType,
  GameDispatchAction,
  GameState,
  Rng,
  StatKey,
} from '@/types/game';

/** Borne une valeur dans [STAT_MIN, STAT_MAX]. */
const clamp = (value: number): number =>
  Math.max(STAT_MIN, Math.min(STAT_MAX, value));

const makeCreature = (id: CreatureId, now: number): Creature => ({
  id,
  name: CREATURE_META[id].name,
  emoji: CREATURE_META[id].emoji,
  asleep: false,
  stats: { hunger: 80, energy: 80, happiness: 80, health: 100 },
  ailment: freshAilment(),
  stage: 'egg',
  stageSince: now,
  happinessAccum: 80,
  adultVariant: null,
  treatGivenAt: [],
  studentUnlocked: false,
  neglectMs: 0,
  grumpy: false,
  depressed: false,
  onVacation: false,
});

/** État de départ d'une nouvelle partie. */
export const createInitialState = (now: number = Date.now()): GameState => ({
  version: SAVE_VERSION,
  hedgehog: makeCreature('hedgehog', now),
  owl: makeCreature('owl', now),
  love: 50,
  coupleEstablished: false,
  loveMaxedAck: false,
  coupleAnniversary: null,
  acknowledgedEvents: [],
  currency: 0,
  lastTick: now,
  cooldowns: {},
});

/** Ajoute du bonheur à un personnage (gain ponctuel, hors action typée). */
const addHappiness = (creature: Creature, amount: number): Creature =>
  amount === 0
    ? creature
    : {
        ...creature,
        stats: { ...creature.stats, happiness: clamp(creature.stats.happiness + amount) },
      };

const STAT_KEYS: StatKey[] = ['hunger', 'energy', 'happiness', 'health'];

/** Applique le decay temporel à un personnage sur `seconds` secondes. */
const decayCreature = (creature: Creature, seconds: number): Creature => {
  const stageMult = stageDecayMultiplier(creature.stage);

  // L'œuf (multiplicateur 0) ne décline pas : on le laisse intact.
  if (stageMult === 0) return creature;

  const next: CreatureStats = { ...creature.stats };

  for (const key of STAT_KEYS) {
    if (creature.asleep && key === 'energy') {
      next.energy = clamp(next.energy + SLEEP_ENERGY_REGEN_PER_SECOND * seconds);
      continue;
    }
    const sleepFactor =
      creature.asleep && key === 'happiness' ? SLEEP_HAPPINESS_DECAY_FACTOR
      : creature.asleep && key === 'hunger' ? SLEEP_HUNGER_DECAY_FACTOR
      : 1;
    const factor = sleepFactor * stageMult;
    next[key] = clamp(next[key] - DECAY_PER_SECOND[key] * factor * seconds);
  }

  // Couplage santé : la faim/énergie au plancher dégradent la santé plus vite.
  const danger =
    (creature.stats.hunger <= HEALTH_DANGER_THRESHOLD ? 1 : 0) +
    (creature.stats.energy <= HEALTH_DANGER_THRESHOLD ? 1 : 0);
  if (danger > 0) {
    next.health = clamp(
      next.health - HEALTH_PENALTY_PER_SECOND * danger * seconds,
    );
  }

  // Saleté ignorée → le bonheur baisse plus vite.
  if (creature.ailment.dirty) {
    next.happiness = clamp(
      next.happiness - DIRTY_HAPPINESS_PENALTY_PER_SECOND * seconds,
    );
  }
  // Maladie → la santé se dégrade plus vite.
  if (creature.ailment.sickDosesLeft > 0) {
    next.health = clamp(
      next.health - SICK_HEALTH_PENALTY_PER_SECOND * seconds,
    );
  }

  // Réveil automatique quand l'énergie est pleine.
  const asleep = creature.asleep && next.energy < STAT_MAX;
  return { ...creature, stats: next, asleep };
};

/** Moyenne du bien-être d'un personnage (0..100). */
const wellbeing = (c: Creature): number =>
  (c.stats.hunger + c.stats.energy + c.stats.happiness + c.stats.health) / 4;

/** Fait dériver l'amour : douce convergence vers le bien-être + pénalité de négligence. */
const driftLove = (state: GameState, seconds: number): number => {
  const target = (wellbeing(state.hedgehog) + wellbeing(state.owl)) / 2;
  const delta = (target - state.love) * Math.min(1, LOVE_DRIFT_PER_SECOND * seconds);
  const neglectPenalty = someoneNeglected(state)
    ? LOVE_NEGLECT_PENALTY_PER_SECOND * seconds
    : 0;
  return clamp(state.love + delta - neglectPenalty);
};

/** Applique decay + maux + évolution de stade + bonheur cumulé à un personnage. */
const tickCreature = (
  creature: Creature,
  seconds: number,
  now: number,
  rng: Rng,
): Creature => {
  const decayed = decayCreature(creature, seconds);
  const ailment = rollAilments(decayed, seconds, rng);
  const withAilment =
    ailment === decayed.ailment ? decayed : { ...decayed, ailment };

  // Bonheur cumulé (sert au choix de variante adulte) — figé une fois adulte.
  const ticks = (seconds * 1000) / TICK_INTERVAL_MS;
  const happinessAccum =
    withAilment.stage === 'adult'
      ? withAilment.happinessAccum
      : accumulateHappiness(
          withAilment.happinessAccum,
          withAilment.stats.happiness,
          ticks,
        );
  const accrued =
    happinessAccum === withAilment.happinessAccum
      ? withAilment
      : { ...withAilment, happinessAccum };

  // Discipline adoucie & fin de vie bienveillante : on cumule le temps de
  // négligence (bonheur critique). Paliers réversibles : grognon → déprime →
  // départ en vacances. Jamais de mort.
  const neglected =
    accrued.stage !== 'egg' &&
    accrued.stats.happiness <= NEGLECT_HAPPINESS_THRESHOLD;
  const neglectMs = neglected
    ? accrued.neglectMs + seconds * 1000
    : Math.max(0, accrued.neglectMs - seconds * 1000);
  const grumpy = accrued.grumpy || neglectMs >= NEGLECT_GRUMPY_MS;
  const depressed = accrued.depressed || neglectMs >= NEGLECT_DEPRESSED_MS;
  const onVacation = accrued.onVacation || neglectMs >= NEGLECT_VACATION_MS;
  const disciplined =
    neglectMs === accrued.neglectMs &&
    grumpy === accrued.grumpy &&
    depressed === accrued.depressed &&
    onVacation === accrued.onVacation
      ? accrued
      : { ...accrued, neglectMs, grumpy, depressed, onVacation };

  return advanceStage(disciplined, now);
};

/** TICK : applique le temps écoulé (gère aussi le rattrapage offline). */
const applyTick = (state: GameState, now: number, rng: Rng = Math.random): GameState => {
  const elapsedMs = Math.min(MAX_OFFLINE_MS, Math.max(0, now - state.lastTick));
  if (elapsedMs <= 0) return state;
  const seconds = elapsedMs / 1000;

  const ticked: GameState = {
    ...state,
    hedgehog: tickCreature(state.hedgehog, seconds, now, rng),
    owl: tickCreature(state.owl, seconds, now, rng),
    love: driftLove(state, seconds),
    lastTick: now,
  };

  // Le couple s'établit dès que les deux sont adultes (verrou levé).
  if (!ticked.coupleEstablished && bothAdult(ticked)) {
    ticked.coupleEstablished = true;
    // L'anniversaire du couple est fixé au jour de l'établissement.
    ticked.coupleAnniversary = monthDay(new Date(now));
  }
  return ticked;
};

const isOnCooldown = (
  state: GameState,
  action: GameActionType,
  now: number,
): boolean => (state.cooldowns[action] ?? 0) > now;

const withCooldown = (
  state: GameState,
  action: GameActionType,
  now: number,
): GameState['cooldowns'] => {
  const ms = ACTION_COOLDOWN_MS[action];
  if (!ms) return state.cooldowns;
  return { ...state.cooldowns, [action]: now + ms };
};

/** Applique les gains de stats d'une action à un personnage.
 *  Les gains positifs sont atténués si le personnage est malade. */
const applyGains = (creature: Creature, action: GameActionType): Creature => {
  const gains = ACTION_STAT_GAINS[action];
  if (!gains) return creature;
  const sick = isSick(creature) && action !== 'heal';
  const next: CreatureStats = { ...creature.stats };
  for (const key of STAT_KEYS) {
    const g = gains[key];
    if (g === undefined) continue;
    const applied = sick && g > 0 ? g * SICK_GAIN_FACTOR : g;
    next[key] = clamp(next[key] + applied);
  }
  return { ...creature, stats: next };
};

/** `clean` : enlève la saleté (+ gains de bonheur). Sans effet si déjà propre. */
const applyClean = (creature: Creature): Creature => {
  const gained = applyGains(creature, 'clean');
  return { ...gained, ailment: { ...creature.ailment, dirty: false } };
};

/** `heal` : consomme une dose de soin (+ gain de santé). Sans effet si sain. */
const applyHeal = (creature: Creature): Creature => {
  if (!isSick(creature)) return creature;
  const gained = applyGains(creature, 'heal');
  return {
    ...gained,
    ailment: {
      ...creature.ailment,
      sickDosesLeft: Math.max(0, creature.ailment.sickDosesLeft - 1),
    },
  };
};

/** `feedTreat` : friandise. Compte les friandises récentes ; l'abus dégrade la santé. */
const applyFeedTreat = (creature: Creature, now: number): Creature => {
  const gained = applyGains(creature, 'feedTreat');
  const recent = [...creature.treatGivenAt, now].filter(
    (t) => now - t <= TREAT_WINDOW_MS,
  );
  const stats = { ...gained.stats };
  if (recent.length > TREAT_ABUSE_THRESHOLD) {
    stats.health = clamp(stats.health - TREAT_ABUSE_HEALTH_PENALTY);
  }
  return { ...gained, stats, treatGivenAt: recent };
};

/** `praise` / `comfort` : réconfortent et lèvent les états négatifs (grognon,
 *  déprime, vacances). C'est le geste qui « rappelle » un perso parti se ressourcer. */
const applyReassure = (creature: Creature, action: GameActionType): Creature => {
  // Au retour de vacances, on redonne un coup de pouce de bonheur.
  const base = creature.onVacation
    ? { ...creature, stats: { ...creature.stats, happiness: clamp(creature.stats.happiness + 30) } }
    : creature;
  const gained = applyGains(base, action);
  return {
    ...gained,
    grumpy: false,
    depressed: false,
    onVacation: false,
    neglectMs: 0,
  };
};

/** Bascule l'état de sommeil d'un personnage. */
const toggleSleep = (creature: Creature): Creature => ({
  ...creature,
  asleep: !creature.asleep,
});

const creatureKey = (id: CreatureId): 'hedgehog' | 'owl' => id;

/** ACTION : applique l'effet d'une action joueur. */
const applyAction = (
  state: GameState,
  action: GameActionType,
  target: ActionTarget,
  now: number,
): GameState => {
  if (isOnCooldown(state, action, now)) return state;

  // Verrou : les actions de couple sont indisponibles tant que le couple
  // n'est pas établi (les deux doivent être adultes).
  if (target === 'couple' && !state.coupleEstablished) return state;

  let next: GameState = { ...state };

  if (target !== 'couple') {
    // Actions individuelles : chaque type a son transform dédié si besoin.
    const key = creatureKey(target);
    const creature = state[key];
    // Parti en vacances : seul « comfort » le rappelle ; les autres soins
    // n'ont aucun effet tant qu'il est absent.
    if (creature.onVacation && action !== 'comfort') return state;
    let updated: Creature;
    switch (action) {
      case 'sleep':
        updated = toggleSleep(creature);
        break;
      case 'clean':
        updated = applyClean(creature);
        break;
      case 'heal':
        updated = applyHeal(creature);
        break;
      case 'feedTreat':
        updated = applyFeedTreat(creature, now);
        break;
      case 'praise':
      case 'comfort':
        updated = applyReassure(creature, action);
        break;
      case 'goToESIGELEC':
      case 'playStardew':
        // Disponible uniquement au stade étudiant.
        if (creature.stage !== 'student') return state;
        updated = { ...applyGains(creature, action), studentUnlocked: true };
        break;
      default:
        // feedMeal / play : gains simples
        updated = applyGains(creature, action);
    }
    next = { ...next, [key]: updated };
  } else if (action === 'tickle') {
    // Les guilis ne donnent du bonheur qu'à ChatChoux (le hibou).
    next = { ...next, owl: applyGains(state.owl, action) };
  } else {
    // Toutes les autres actions de couple touchent les deux.
    next = {
      ...next,
      hedgehog: applyGains(state.hedgehog, action),
      owl: applyGains(state.owl, action),
    };
  }

  next.love = clamp(next.love + (ACTION_LOVE_GAIN[action] ?? 0));
  next.cooldowns = withCooldown(state, action, now);
  return next;
};

export const gameReducer = (
  state: GameState,
  action: GameDispatchAction,
): GameState => {
  switch (action.type) {
    case 'TICK':
      return applyTick(state, action.now, action.rng);
    case 'ACTION': {
      // On applique d'abord le temps écoulé pour que l'action parte d'un état à jour.
      const ticked = applyTick(state, action.now);
      return applyAction(ticked, action.action, action.target, action.now);
    }
    case 'FINISH_MINIGAME': {
      const ticked = applyTick(state, action.now);
      const { happiness, love, currency } = action.reward;
      return {
        ...ticked,
        hedgehog: addHappiness(ticked.hedgehog, happiness),
        owl: addHappiness(ticked.owl, happiness),
        love: clamp(ticked.love + love),
        currency: Math.max(0, ticked.currency + currency),
      };
    }
    case 'ACK_LOVE_MAXED':
      return state.loveMaxedAck ? state : { ...state, loveMaxedAck: true };
    case 'ACK_EVENT': {
      if (state.acknowledgedEvents.includes(action.id)) return state;
      // Petit bonus festif : amour + bonheur des deux.
      const ticked = applyTick(state, action.now);
      return {
        ...ticked,
        love: clamp(ticked.love + 8),
        hedgehog: addHappiness(ticked.hedgehog, 10),
        owl: addHappiness(ticked.owl, 10),
        acknowledgedEvents: [...ticked.acknowledgedEvents, action.id],
      };
    }
    case 'HYDRATE':
      return applyTick(action.state, Date.now());
    case 'RESET':
      return createInitialState();
    default:
      return state;
  }
};
