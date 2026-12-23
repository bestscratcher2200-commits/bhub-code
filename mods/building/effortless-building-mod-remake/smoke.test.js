const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, 'world-code.js'), 'utf8');

function makeWorld(creative = true) {
  const state = { now: 1000, creative, blocks: [], messages: [], effects: 0 };
  const api = {
    broadcastMessage() {},
    getClientOption(_id, key) { return key === 'creative' ? state.creative : null; },
    sendMessage(_id, message) { state.messages.push(message); },
    removeItemName() {},
    giveItem() {},
    setClientOption() {},
    getHeldItem() { return { name: 'Stone' }; },
    playSound() {},
    getPlayerIds() { return []; },
    playParticleEffect() { state.effects++; },
    setBlock(x, y, z, type) { state.blocks.push({ x, y, z, type }); },
  };
  const context = vm.createContext({ api, Date: { now: () => state.now }, Math });
  vm.runInContext(source, context, { filename: 'world-code.js' });
  return { context, state };
}

test('builder refuses activation outside creative mode', () => {
  const { context, state } = makeWorld(false);
  context.onPlayerChat('p1', '!build');
  assert.equal(context._EB.p1, undefined);
  assert.match(state.messages[0], /Creative Mode/);
});

test('bounded selection queues work and drains no more than 50 blocks per tick', () => {
  const { context, state } = makeWorld(true);
  context.onPlayerChat('p1', '!build');
  context.runEB('p1', [0, 0, 0], true);
  state.now += 401;
  context.runEB('p1', [1, 1, 1], true);
  assert.equal(context._EBQ.length, 8);
  context.tick(50);
  assert.equal(state.blocks.length, 8);
  assert.equal(context._EBQ.length, 0);
});

test('builder rejects selections exceeding the 4,000-block cap', () => {
  const { context, state } = makeWorld(true);
  context.onPlayerChat('p1', '!build');
  context.runEB('p1', [0, 0, 0], true);
  state.now += 401;
  context.runEB('p1', [20, 20, 20], true);
  assert.equal(context._EBQ.length, 0);
  assert.ok(state.messages.some((message) => /Area too large/.test(message)));
});
