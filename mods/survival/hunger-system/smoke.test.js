"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "world-code.js"), "utf8");

function createWorld() {
  const calls = [];
  let heldItem = { name: "Apple", amount: 2 };
  const api = {
    progressBarUpdate: (...args) => calls.push(["progressBarUpdate", args]),
    applyEffect: (...args) => calls.push(["applyEffect", args]),
    removeEffect: (...args) => calls.push(["removeEffect", args]),
    getPlayerIds: () => ["player-1"],
    getHeldItem: () => heldItem,
    getSelectedInventorySlotI: () => 3,
    setItemSlot: (...args) => calls.push(["setItemSlot", args]),
  };
  const sandbox = { api, console, Math, Object, String };
  vm.runInNewContext(source, sandbox, { filename: "world-code.js" });
  return { sandbox, calls, setHeldItem: (item) => (heldItem = item) };
}

test("joining initializes hunger and eating consumes one food unit", () => {
  const { sandbox, calls, setHeldItem } = createWorld();
  sandbox.onPlayerJoin("player-1");
  sandbox.data["player-1"].hunger = 50;

  sandbox.onPlayerAttemptAltAction("player-1");
  assert.equal(sandbox.data["player-1"].hunger, 54);
  assert.ok(
    calls.some(
      ([method, args]) =>
        method === "setItemSlot" &&
        args[0] === "player-1" &&
        args[1] === 3 &&
        args[2] === "Apple" &&
        args[3] === 1,
    ),
  );

  setHeldItem({ name: "Apple", amount: 1 });
  sandbox.onPlayerAttemptAltAction("player-1");
  assert.ok(
    calls.some(
      ([method, args]) => method === "setItemSlot" && args[2] === "Air",
    ),
  );
});

test("tick applies micro-decay and starvation effects recover above threshold", () => {
  const { sandbox, calls } = createWorld();
  sandbox.onPlayerJoin("player-1");
  for (let i = 0; i < 10; i++) sandbox.tick();
  assert.equal(sandbox.data["player-1"].hunger, 99.99);

  sandbox.setHunger("player-1", 4);
  assert.ok(calls.some(([method, args]) => method === "applyEffect" && args[1] === "Poisoned"));
  sandbox.setHunger("player-1", 5);
  assert.ok(calls.some(([method, args]) => method === "removeEffect" && args[1] === "Poisoned"));
});
