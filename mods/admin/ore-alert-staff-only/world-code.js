// Ore Alert — Bloxdhub mod
// Edit STAFF names below

const STAFF = ["S"]; // e.g. ["FraseTheDoctor", "___Saparata__"]

const ORES = {
  "Diamond Ore": "💎 Diamond",
  "Gold Ore": "🥇 Gold",
  "Iron Ore": "⚙ Iron",
  "Coal Ore": "⬛ Coal",
  "Moonstone Ore": "🌙 Moonstone",
  "Emerald Ore": "💚 Emerald",
  "Lapis Ore": "🔵 Lapis",
  "Redstone Ore": "🔴 Redstone"
};

function isStaff(id) {
  try {
    const n = api.getEntityName(id);
    for (let i = 0; i < STAFF.length; i++) {
      if (STAFF[i] === n) return true;
    }
  } catch (e) {}
  return false;
}

function alertStaff(who, label, x, y, z) {
  let ids = [];
  try { ids = api.getPlayerIds() || []; } catch (e) {}

  const msg = "⚠ ORE ALERT ⚠ " + who + " found " + label + " @ " + x + " " + y + " " + z;

  for (let i = 0; i < ids.length; i++) {
    if (!isStaff(ids[i])) continue;
    try {
      api.sendMessage(ids[i], msg, { color: "orange" });
    } catch (e) {}
  }
}

onPlayerChangeBlock = (id, x, y, z, fromBlock, toBlock) => {
  try {
    const from = String(fromBlock || "");
    const label = ORES[from];
    if (!label) return;

    let who = "Someone";
    try { who = api.getEntityName(id); } catch (e) {}

    alertStaff(who, label, Math.floor(x), Math.floor(y), Math.floor(z));
  } catch (e) {}
};
