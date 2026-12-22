"use strict";

// Lightweight VM smoke tests for startup and callback/scheduler wiring. The API
// proxy supplies only a small mock world; this is not a Bloxd integration test.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "world-code.js"), "utf8");
const compactSource = fs.readFileSync(
  path.join(__dirname, "world-code.compact.js"),
  "utf8",
);

function createWorld(
  playerIds = [],
  initialGlobals = {},
  apiOverrides = {},
  code = source,
) {
  const calls = [];
  const logs = [];
  const api = new Proxy(
    {},
    {
      get(_target, method) {
        if (Object.hasOwn(apiOverrides, method)) return apiOverrides[method];
        return (...args) => {
          calls.push([method, args]);
          if (method === "getPlayerIds") return playerIds;
          if (method === "now") return 1;
          if (method === "isPlayer" || method === "isAlive") return true;
          if (method === "getPosition") return [0, 0, 0];
          if (method === "getEntityName") return "Smoke Tester";
          if (method === "getPlayerFacingInfo") {
            return {
              dir: [0, 0, 1],
              left: [-1, 0, 0],
              right: [1, 0, 0],
              up: [0, 1, 0],
            };
          }
          if (method === "getHealth" || method === "getMaxHealth") return 100;
          if (method === "getPlayerDbId") return "smoke-player-db-id";
          if (method === "getBlock") return "Air";
          if (method === "isBlockInLoadedChunk") return true;
          if (method === "getItemSlot" || method === "getHeldItem") return null;
          if (method === "getEntitiesInRect" || method === "getMobIds")
            return [];
          if (method === "log") logs.push(String(args[0]));
          return undefined;
        };
      },
    },
  );

  const sandbox = {
    ...initialGlobals,
    api,
    console,
    Math,
    Date,
    Array,
    Object,
    Number,
    String,
    RegExp,
    Set,
    Map,
    JSON,
    parseInt,
    parseFloat,
    Infinity,
    NaN,
  };
  vm.runInNewContext(code, sandbox, {
    filename: "world-code.js",
    timeout: 5000,
  });
  return { sandbox, calls, logs };
}

test("startup installs callbacks and scheduler preserves prior tick handler", () => {
  let previousTickCalls = 0;
  const { sandbox, logs } = createWorld([], {
    tick: () => previousTickCalls++,
  });

  for (const callback of [
    "tick",
    "onPlayerJoin",
    "onPlayerLeave",
    "playerCommand",
    "onPlayerBoughtShopItem",
    "onPlayerDamagingOtherPlayer",
    "onPlayerDamagingMob",
    "onMobDamagingPlayer",
  ]) {
    assert.equal(typeof sandbox[callback], "function", `${callback} installed`);
  }

  let delayedTaskCalls = 0;
  sandbox.jj_16(1, () => delayedTaskCalls++);
  sandbox.tick();
  assert.equal(previousTickCalls, 1, "previous tick handler is preserved");
  assert.equal(delayedTaskCalls, 1, "scheduled task runs on its due tick");

  let followingTaskCalls = 0;
  sandbox.jj_16(0, () => {
    throw new Error("expected test failure");
  });
  sandbox.jj_16(0, () => followingTaskCalls++);
  sandbox.tick();
  assert.equal(
    followingTaskCalls,
    1,
    "a failed task does not stop later tasks",
  );
  assert.ok(
    logs.some((message) => message.includes("JJK scheduled task error")),
  );
});

test("every advertised technique move has data and a dispatcher", () => {
  const { sandbox } = createWorld();
  for (const [techniqueName, technique] of Object.entries(
    sandbox.jjkTechniques,
  )) {
    for (const move of technique.moves) {
      assert.ok(
        sandbox.jjkMoves[move],
        `${techniqueName} move metadata: ${move}`,
      );
      assert.equal(
        typeof sandbox.jj_8q[move],
        "function",
        `${techniqueName} move dispatcher: ${move}`,
      );
    }
  }
});

test("compact install variant loads with the same techniques and dispatchers", () => {
  const { sandbox } = createWorld([], {}, {}, compactSource);
  assert.deepEqual(
    Object.keys(sandbox.jjkTechniques).sort(),
    Object.keys(createWorld().sandbox.jjkTechniques).sort(),
  );
  for (const technique of Object.values(sandbox.jjkTechniques)) {
    for (const move of technique.moves) {
      assert.ok(sandbox.jjkMoves[move], `compact move metadata: ${move}`);
      assert.equal(typeof sandbox.jj_8q[move], "function");
    }
  }
  assert.doesNotThrow(() => sandbox.tick());
});

test("all move dispatchers tolerate a benign no-target mock world", () => {
  const { sandbox } = createWorld();
  for (const [move, handler] of Object.entries(sandbox.jj_8q)) {
    assert.doesNotThrow(() => handler("smoke-player"), move);
  }
});

test("placed meshes are tracked until their expiration and then destroyed", () => {
  const { sandbox, calls } = createWorld(
    [],
    {},
    {
      createPlacedMesh: () => "mock-mesh-id",
    },
  );

  assert.equal(sandbox.jj_1y("Box", {}, [0, 0, 0], 10), "mock-mesh-id");
  assert.equal(sandbox.jjkPlacedMeshes.length, 1);
  sandbox.jj_21(5000, false);
  assert.equal(
    sandbox.jjkPlacedMeshes.length,
    1,
    "mesh remains before expiration",
  );
  sandbox.jj_21(11000, true);
  assert.equal(sandbox.jjkPlacedMeshes.length, 0);
  assert.equal(
    calls.filter(
      ([method, args]) =>
        method === "destroyPlacedMesh" && args[0] === "mock-mesh-id",
    ).length,
    1,
  );
});

test("startup with a player, join callback, and live tick do not throw", () => {
  const { sandbox, calls } = createWorld(["smoke-player"]);
  assert.doesNotThrow(() => sandbox.onPlayerJoin("smoke-player"));
  assert.doesNotThrow(() => sandbox.tick());
  assert.equal(sandbox.playerCommand("smoke-player", "jjk"), true);
  assert.equal(sandbox.playerCommand("smoke-player", "summon special"), false);
  assert.equal(sandbox.playerCommand("smoke-player", "admin"), true);
  assert.equal(
    calls.filter(([method]) => method === "openShop").length,
    1,
    "non-admin cannot open the admin panel",
  );
  assert.ok(calls.some(([method]) => method === "openShop"));
  sandbox.onPlayerBoughtShopItem("smoke-player", "jjksorcerers", "Gojo");
  assert.equal(sandbox.jjk["smoke-player"].tech, "Gojo");
  assert.ok(calls.some(([method]) => method === "giveItem"));
  assert.equal(
    calls.some(([method]) => method === "attemptSpawnMob"),
    false,
  );
  assert.ok(calls.some(([method]) => method === "setEveryoneSettingForPlayer"));
  assert.ok(calls.some(([method]) => method === "sendMessage"));
});

function fakeFinger() {
  return {
    name: "Bone",
    attributes: { customAttributes: { jjkFinger: true } },
  };
}

test("a capped finger stack is not removed when consumption is rejected", () => {
  let removedItems = 0;
  const finger = fakeFinger();
  const { sandbox } = createWorld(
    ["smoke-player"],
    {},
    {
      getHeldItem: () => finger,
      getItemSlot: () => finger,
      setItemSlot: () => removedItems++,
    },
  );
  const state = sandbox.jj_15("smoke-player");
  state.tech = "Gojo";
  state.fingers = sandbox.jjkMaxFingers;

  assert.equal(sandbox.jj_4w("smoke-player"), true);
  assert.equal(removedItems, 0, "item is retained at the finger cap");
  assert.equal(state.fingers, sandbox.jjkMaxFingers);
});

test("a valid finger is removed and consumed for a sorcerer", () => {
  let removedItems = 0;
  const finger = fakeFinger();
  const { sandbox } = createWorld(
    ["smoke-player"],
    {},
    {
      getHeldItem: () => finger,
      getItemSlot: () => finger,
      setItemSlot: () => removedItems++,
    },
  );
  const state = sandbox.jj_15("smoke-player");
  state.tech = "Gojo";

  assert.equal(sandbox.jj_4w("smoke-player"), true);
  assert.equal(removedItems, 1);
  assert.equal(state.fingers, 1);
});

test("a failed inventory removal does not grant finger effects", () => {
  const finger = fakeFinger();
  const { sandbox } = createWorld(
    ["smoke-player"],
    {},
    {
      getHeldItem: () => finger,
      getItemSlot: () => finger,
      setItemSlot: () => {
        throw new Error("mock inventory failure");
      },
    },
  );
  const state = sandbox.jj_15("smoke-player");
  state.tech = "Gojo";

  assert.equal(sandbox.jj_4w("smoke-player"), true);
  assert.equal(state.fingers, 0, "failed removal must not grant progression");
});

function createArmorPurchaseHarness(giveItem) {
  const slots = Array(46).fill(null);
  let coinRemovals = 0;
  const { sandbox } = createWorld(
    [],
    {},
    {
      getInventoryItemAmount: () => 500,
      getInventoryFreeSlotCount: () => 4,
      getItemSlot: (_playerId, slot) => slots[slot],
      giveItem: (playerId, itemName, amount, attributes) =>
        giveItem(slots, playerId, itemName, amount, attributes),
      setItemSlot: (_playerId, slot, itemName, amount, attributes) => {
        slots[slot] =
          itemName === "Air" ? null : { name: itemName, amount, attributes };
      },
      removeItemName: () => coinRemovals++,
    },
  );
  return {
    sandbox,
    slots,
    get coinRemovals() {
      return coinRemovals;
    },
  };
}

test("failed cursed-armor grant rolls back partial inventory changes", () => {
  let attempts = 0;
  const { sandbox, slots, coinRemovals } = createArmorPurchaseHarness(
    (inventory, _playerId, itemName, amount, attributes) => {
      attempts++;
      if (attempts === 3) return 0;
      const slot = inventory.findIndex((item) => item === null);
      inventory[slot] = { name: itemName, amount, attributes };
      return 1;
    },
  );
  const existingItem = {
    name: "Dirt",
    amount: 37,
    attributes: { customAttributes: { test: "preserve" } },
  };
  slots[0] = existingItem;

  sandbox.jj_7j("smoke-player", "set:Simple Domain");
  assert.equal(attempts, 3, "stop after the first failed grant");
  assert.deepEqual(slots[0], existingItem, "rollback preserves existing items");
  assert.ok(
    slots.slice(1).every((item) => item === null),
    "rollback removes partial set",
  );
  assert.equal(coinRemovals, 0, "failed set purchase does not charge coins");
});

test("successful cursed-armor grant charges once after all four pieces arrive", () => {
  const purchase = createArmorPurchaseHarness(
    (inventory, _playerId, itemName, amount, attributes) => {
      const slot = inventory.findIndex((item) => item === null);
      inventory[slot] = { name: itemName, amount, attributes };
      return 1;
    },
  );

  purchase.sandbox.jj_7j("smoke-player", "set:Simple Domain");
  assert.equal(purchase.slots.filter(Boolean).length, 4);
  assert.equal(purchase.coinRemovals, 1);
});
