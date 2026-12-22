"use strict";

// Lightweight VM smoke tests for startup and callback/scheduler wiring. The API
// proxy supplies only a small mock world; this is not a Bloxd integration test.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "world-code.js"), "utf8");

function createWorld(playerIds = [], initialGlobals = {}) {
  const calls = [];
  const logs = [];
  const api = new Proxy(
    {},
    {
      get(_target, method) {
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
  vm.runInNewContext(source, sandbox, {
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
  const chained = sandbox;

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
    assert.equal(typeof chained[callback], "function", `${callback} installed`);
  }

  let delayedTaskCalls = 0;
  chained.jj_16(1, () => delayedTaskCalls++);
  chained.tick();
  assert.equal(previousTickCalls, 1, "previous tick handler is preserved");
  assert.equal(delayedTaskCalls, 1, "scheduled task runs on its due tick");

  let followingTaskCalls = 0;
  chained.jj_16(0, () => {
    throw new Error("expected test failure");
  });
  chained.jj_16(0, () => followingTaskCalls++);
  chained.tick();
  assert.equal(
    followingTaskCalls,
    1,
    "a failed task does not stop later tasks",
  );
  assert.ok(
    logs.some((message) => message.includes("JJK scheduled task error")),
  );
});

test("startup with a player, join callback, and live tick do not throw", () => {
  const { sandbox, calls } = createWorld(["smoke-player"]);
  assert.doesNotThrow(() => sandbox.onPlayerJoin("smoke-player"));
  assert.doesNotThrow(() => sandbox.tick());
  assert.equal(sandbox.playerCommand("smoke-player", "jjk"), true);
  assert.equal(sandbox.playerCommand("smoke-player", "summon special"), false);
  assert.ok(calls.some(([method]) => method === "openShop"));
  assert.equal(
    calls.some(([method]) => method === "attemptSpawnMob"),
    false,
  );
  assert.ok(calls.some(([method]) => method === "setEveryoneSettingForPlayer"));
  assert.ok(calls.some(([method]) => method === "sendMessage"));
});
