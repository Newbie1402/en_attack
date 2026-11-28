import { describe, expect, it } from 'vitest';

import { createSimulation, stepSimulation } from './simulation';
import type { SimulationEvent } from './types';

const board = { columns: 10, rows: 5, deploymentColumns: 3 } as const;

describe('passive unit combat', () => {
  it('keeps shield formula-free and intercepts a same-lane enemy', () => {
    let state = createSimulation({
      board,
      startingEnergy: 250,
      hearts: 3,
      seed: 601,
      startingUnits: [{ kind: 'shield', cell: { col: 1, row: 2 } }],
    });

    const rejected = stepSimulation(state, [
      { type: 'start' },
      { type: 'assignFormula', unitId: 'unit-1', expression: '0' },
      { type: 'spawnEnemy', kind: 'fox', x: 2.3, lane: 2 },
    ]);
    expect(rejected.events).toContainEqual({
      type: 'commandRejected',
      reason: 'NO_FORMULA_REQUIRED',
    });
    state = rejected.state;

    let intercepted = false;
    for (let tick = 0; tick < 120; tick += 1) {
      const result = stepSimulation(state);
      state = result.state;
      if (result.events.some((event) => event.type === 'enemyInterceptedByShield')) {
        intercepted = true;
        break;
      }
    }

    expect(intercepted).toBe(true);
    expect(state.units[0]?.attackState).toBe('DISABLED');
    expect(state.units[0]?.assignedFormula).toBeNull();
    expect(state.formulaOwnership).toHaveLength(0);
    expect(state.projectiles).toHaveLength(0);
    expect(state.hearts).toBe(3);
  });

  it('arms, detonates and consumes a mine through the damage pipeline', () => {
    let state = createSimulation({
      board,
      startingEnergy: 250,
      hearts: 3,
      seed: 602,
      startingSkills: { doubleDamage: 1 },
      startingUnits: [{ kind: 'mine', cell: { col: 1, row: 2 } }],
    });
    state = stepSimulation(state, [
      { type: 'start' },
      { type: 'useSkill', skill: 'doubleDamage' },
      { type: 'spawnEnemy', kind: 'fox', x: 2.3, lane: 2 },
    ]).state;

    let resultEvents: readonly SimulationEvent[] = [];
    for (let tick = 0; tick < 90; tick += 1) {
      const result = stepSimulation(state);
      state = result.state;
      resultEvents = result.events;
      if (result.events.some((event) => event.type === 'mineDetonated')) break;
    }

    expect(resultEvents.some((event) => event.type === 'mineArmed')).toBe(true);
    expect(resultEvents).toContainEqual(
      expect.objectContaining({ type: 'mineDetonated', unitId: 'unit-1' }),
    );
    expect(resultEvents).toContainEqual(
      expect.objectContaining({ type: 'mineHit', unitId: 'unit-1', enemyId: 'entity-2' }),
    );
    expect(state.units).toHaveLength(0);
    expect(state.projectiles).toHaveLength(0);
    expect(state.effects.doubleDamageArmed).toBe(true);
  });

  it('routes mine damage through enemy shield and armor before health', () => {
    let state = createSimulation({
      board,
      startingEnergy: 250,
      hearts: 3,
      seed: 603,
      startingUnits: [{ kind: 'mine', cell: { col: 1, row: 2 } }],
    });
    state = stepSimulation(state, [
      { type: 'start' },
      { type: 'spawnEnemy', kind: 'iceGuard', x: 2.3, lane: 2 },
    ]).state;

    let mineHit: Extract<SimulationEvent, { type: 'mineHit' }> | undefined;
    for (let tick = 0; tick < 90; tick += 1) {
      const result = stepSimulation(state);
      state = result.state;
      mineHit = result.events.find(
        (event): event is Extract<SimulationEvent, { type: 'mineHit' }> => event.type === 'mineHit',
      );
      if (mineHit !== undefined) break;
    }

    expect(mineHit).toMatchObject({
      damage: 5,
      absorbed: 115,
      armorRemaining: 0,
      shieldRemaining: 0,
    });
    expect(state.enemies[0]?.health).toBe(235);
  });
});
