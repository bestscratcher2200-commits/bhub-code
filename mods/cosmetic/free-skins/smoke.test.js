"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "world-code.js"), "utf8");

test("skin preset command applies all preset texture layers to the mesh", () => {
  const calls = [];
  const api = new Proxy(
    {},
    {
      get: (_target, method) =>
        (...args) => {
          calls.push([method, args]);
          if (method === "attemptCreateMeshEntity") return "mesh-1";
          if (method === "getEntityName") return "Smoke Tester";
        },
    },
  );
  const sandbox = { api, Object, String };
  vm.runInNewContext(source, sandbox, { filename: "world-code.js" });

  sandbox.onPlayerJoin("player-1");
  sandbox.playerCommand("player-1", "skin alice");

  const updates = calls.filter(([method]) => method === "updateMeshEntity");
  assert.equal(updates.length, 9, "all nine appearance layers are applied");
  assert.ok(
    updates.some(([, args]) => args[2].textures.skin === "skin_0_0"),
    "alice skin layer is applied",
  );
  assert.ok(
    calls.some(
      ([method, args]) =>
        method === "setTargetedPlayerSettingForEveryone" &&
        args[1] === "canSee" &&
        args[2] === false,
    ),
    "normal player model is hidden while the cosmetic mesh is used",
  );
});
