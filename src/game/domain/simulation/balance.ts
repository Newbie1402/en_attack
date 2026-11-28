import type { EnemyKind, ProjectileEffect, UnitBehavior, UnitKind } from './types';

export interface UnitBalance {
  readonly behavior: UnitBehavior;
  readonly cost: number;
  readonly damage: number;
  readonly cooldownTicks: number;
  readonly horizontalSpeed: number;
  readonly radius: number;
  readonly maxHits: number;
  readonly projectileEffect: ProjectileEffect;
  readonly guardCooldownTicks: number;
  readonly guardContactRadiusCells: number;
  readonly guardHoldTicks: number;
  readonly trapArmingTicks: number;
  readonly trapTriggerRadiusCells: number;
  readonly trapBlastRadiusCells: number;
  readonly trapDamage: number;
  readonly trapCharges: number;
}

const rangedRules = {
  behavior: 'ranged_formula' as const,
  guardCooldownTicks: 0,
  guardContactRadiusCells: 0,
  guardHoldTicks: 0,
  trapArmingTicks: 0,
  trapTriggerRadiusCells: 0,
  trapBlastRadiusCells: 0,
  trapDamage: 0,
  trapCharges: 0,
};

export const unitBalance: Readonly<Record<UnitKind, UnitBalance>> = {
  snow: {
    ...rangedRules,
    cost: 100,
    damage: 25,
    cooldownTicks: 108,
    horizontalSpeed: 6,
    radius: 0.12,
    maxHits: 2,
    projectileEffect: 'normal',
  },
  frost: {
    ...rangedRules,
    cost: 175,
    damage: 15,
    cooldownTicks: 132,
    horizontalSpeed: 5,
    radius: 0.15,
    maxHits: 1,
    projectileEffect: 'chill',
  },
  heavy: {
    ...rangedRules,
    cost: 250,
    damage: 65,
    cooldownTicks: 210,
    horizontalSpeed: 4,
    radius: 0.22,
    maxHits: 1,
    projectileEffect: 'normal',
  },
  shield: {
    ...rangedRules,
    behavior: 'passive_guard',
    cost: 140,
    damage: 12,
    cooldownTicks: 150,
    horizontalSpeed: 4.5,
    radius: 0.16,
    maxHits: 1,
    projectileEffect: 'ward',
    guardCooldownTicks: 12 * 60,
    guardContactRadiusCells: 0.4,
    guardHoldTicks: Math.round(0.65 * 60),
  },
  fire: {
    ...rangedRules,
    cost: 210,
    damage: 18,
    cooldownTicks: 126,
    horizontalSpeed: 5.2,
    radius: 0.14,
    maxHits: 1,
    projectileEffect: 'burn',
  },
  witch: {
    ...rangedRules,
    cost: 260,
    damage: 14,
    cooldownTicks: 168,
    horizontalSpeed: 4.2,
    radius: 0.16,
    maxHits: 1,
    projectileEffect: 'hex',
  },
  mine: {
    ...rangedRules,
    behavior: 'passive_trap',
    cost: 75,
    damage: 0,
    cooldownTicks: 0,
    horizontalSpeed: 0,
    radius: 0,
    maxHits: 0,
    projectileEffect: 'normal',
    trapArmingTicks: Math.round(0.75 * 60),
    trapTriggerRadiusCells: 0.42,
    trapBlastRadiusCells: 0.9,
    trapDamage: 120,
    trapCharges: 1,
  },
  nest: {
    ...rangedRules,
    behavior: 'producer',
    cost: 50,
    damage: 0,
    cooldownTicks: 0,
    horizontalSpeed: 0,
    radius: 0,
    maxHits: 0,
    projectileEffect: 'normal',
  },
};

export function unitBehavior(kind: UnitKind): UnitBehavior {
  return unitBalance[kind].behavior;
}

export function requiresFormula(kind: UnitKind): boolean {
  return unitBehavior(kind) === 'ranged_formula';
}

export interface EnemyBalance {
  readonly health: number;
  readonly armor: number;
  readonly shield: number;
  readonly speed: number;
  readonly radius: number;
  readonly freezeResistance: number;
}

export const enemyBalance: Readonly<Record<EnemyKind, EnemyBalance>> = {
  fox: { health: 100, armor: 0, shield: 0, speed: 0.28, radius: 0.27, freezeResistance: 0 },
  rabbit: { health: 55, armor: 0, shield: 0, speed: 0.52, radius: 0.23, freezeResistance: 0 },
  boar: { health: 180, armor: 0, shield: 0, speed: 0.18, radius: 0.34, freezeResistance: 0 },
  turtle: { health: 140, armor: 100, shield: 0, speed: 0.14, radius: 0.36, freezeResistance: 0 },
  raven: { health: 90, armor: 0, shield: 0, speed: 0.36, radius: 0.25, freezeResistance: 0 },
  wolf: { health: 160, armor: 0, shield: 0, speed: 0.24, radius: 0.3, freezeResistance: 0.7 },
  wallJumper: {
    health: 125,
    armor: 0,
    shield: 0,
    speed: 0.34,
    radius: 0.27,
    freezeResistance: 0.15,
  },
  iceGuard: {
    health: 240,
    armor: 25,
    shield: 90,
    speed: 0.16,
    radius: 0.38,
    freezeResistance: 0.85,
  },
  guardian: { health: 1500, armor: 0, shield: 0, speed: 0.065, radius: 0.48, freezeResistance: 0 },
};
