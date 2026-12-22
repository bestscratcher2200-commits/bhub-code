"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "world-code.js"), "utf8");

test("ore alerts are sent only to configured staff names", () => {
  const messages = [];
  const names = {
    staff: "S",
    player: "Regular Player",
    miner: "Example Miner",
  };
  const api = {
    getEntityName: (id) => names[id],
    getPlayerIds: () => ["staff", "player"],
    sendMessage: (...args) => messages.push(args),
  };
  const sandbox = { api, String, Math };
  vm.runInNewContext(source, sandbox, { filename: "world-code.js" });

  sandbox.onPlayerChangeBlock("miner", 12.9, 34.7, -5.2, "Diamond Ore", "Air");
  assert.equal(messages.length, 1);
  assert.equal(messages[0][0], "staff");
  assert.match(messages[0][1], /Example Miner found 💎 Diamond @ 12 34 -6/);
});

test("non-ore block changes do not send alerts", () => {
  const messages = [];
  const api = {
    getEntityName: () => "Miner",
    getPlayerIds: () => ["staff"],
    sendMessage: (...args) => messages.push(args),
  };
  const sandbox = { api, String, Math };
  vm.runInNewContext(source, sandbox, { filename: "world-code.js" });

  sandbox.onPlayerChangeBlock("miner", 1, 2, 3, "Stone", "Air");
  assert.equal(messages.length, 0);
});
