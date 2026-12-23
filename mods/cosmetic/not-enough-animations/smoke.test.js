const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, 'world-code.js'), 'utf8');
function makeWorld() {
  const state = { now: 1000, animations: [], blocksRead: 0 };
  const api = {
    now: () => state.now,
    getPlayerIds: () => ['p1'],
    getVelocity: () => [0, 0, 0],
    getBlockCoordinatesPlayerStandingOn: () => [[0, 0, 0]],
    getUnitCoordinatesLifeformWithin: () => [],
    getBlock: () => { state.blocksRead++; return 'Air'; },
    setPlayerPose() {},
    animateEntity: (_id, animation) => state.animations.push(animation),
    getHeldItem: () => null,
  };
  const context = vm.createContext({ api });
  vm.runInContext(source, context, { filename: 'world-code.js' });
  return { context, state };
}

test('idle animation starts once and is not resent while mode stays idle', () => {
  const { context, state } = makeWorld();
  context.tick(50);
  context.tick(50);
  assert.equal(state.animations.length, 1);
  assert.equal(context.playerStates.p1.mode, 'idle');
});

test('eating lock suppresses movement animation', () => {
  const { context, state } = makeWorld();
  context.playerStates.p1 = { mode: 'none', isEating: true, landLock: 0, animLock: 0 };
  context.tick(50);
  assert.equal(state.animations.length, 0);
});

test('player leave clears per-player animation state', () => {
  const { context } = makeWorld();
  context.tick(50);
  context.onPlayerLeave('p1');
  assert.equal(context.playerStates.p1, undefined);
});
