const GLIDER_DURABILITY_INTERVAL = 1000;

// "custom" = inside customAttributes, "top" = top-level attribute, "off" = disabled
const BAR_MODE = "custom";

const ITEM_DATA = {
  Chestplate: { materials: ["Wood", "Iron", "Fur", "Gold", "Diamond"], durability: [80, 240, 290, 112, 528] },
  Leggings: { materials: ["Wood", "Iron", "Gold", "Diamond"], durability: [75, 225, 105, 495] },
  Boots: { materials: ["Wood", "Spiked", "Iron", "Gold", "Diamond"], durability: [65, 100, 195, 91, 429] },
  Helmet: { materials: ["Wood", "Iron", "Gold", "Diamond"], durability: [55, 165, 77, 363] },
  Gauntlets: { materials: ["Wood", "Iron", "Gold", "Diamond"], durability: [55, 165, 77, 363] },
  Sword: { materials: ["Wood", "Stone", "Iron", "Gold", "Diamond", "Knight"], durability: [59, 131, 250, 32, 1561, 2031] },
  Pickaxe: { materials: ["Wood", "Stone", "Iron", "Moonstone", "Gold", "Diamond", "Golem"], durability: [59, 131, 250, 32, 1561, 2031, 1801] },
  Axe: { materials: ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Artisan"], durability: [59, 131, 250, 32, 1561, 2031, 2500] },
  Spade: { materials: ["Wood", "Stone", "Iron", "Gold", "Diamond"], durability: [59, 131, 250, 32, 1561] },
  Hoe: { materials: ["Wood", "Stone", "Iron", "Gold", "Diamond"], durability: [59, 131, 250, 32, 1561] },
  Bow: { materials: ["Wood", "Stone", "Iron", "Gold", "Diamond"], durability: [384, 384, 384, 384, 384] },
  Crossbow: { materials: ["Wood", "Stone", "Iron", "Gold", "Diamond"], durability: [326, 326, 326, 326, 326] },
  Dagger: { materials: ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone"], durability: [59, 131, 250, 32, 1561, 1681] },
  Whip: { materials: ["Wood", "Iron", "Gold", "Diamond", "Moonstone"], durability: [120, 240, 480, 900, 1200] },
  Spear: { materials: ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone"], durability: [131, 250, 500, 800, 1200, 1400] },
  Mace: { materials: ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone"], durability: [131, 250, 500, 800, 1200, 1400] },
  Staff: { materials: ["Diamond"], durability: [1400] },
  "Hang Glider": { materials: ["Wood", "Iron", "Gold", "Diamond"], durability: [432, 864, 216, 1080] }
};

const DIAMOND_TIER_MATERIALS = ["Amethite", "Rubellite", "Magmasteel", "Serpentite", "Astral", "Spectral", "Geo", "Sanguine", "Cursemetal", "Kingly Diamond", "Kingly Amethite", "Military"];
for (const type of ["Chestplate", "Leggings", "Boots", "Helmet", "Gauntlets"]) {
  const data = ITEM_DATA[type];
  const diamond = data.durability[data.materials.indexOf("Diamond")];
  for (const material of DIAMOND_TIER_MATERIALS) { data.materials.push(material); data.durability.push(diamond); }
}

const TOOL_DIAMOND_TIER_MATERIALS = ["Amethite", "Magmasteel", "Rubellite", "Serpentite", "Astral", "Spectral", "Geo", "Sanguine"];
for (const type of ["Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Staff"]) {
  const data = ITEM_DATA[type];
  const diamond = data.durability[data.materials.indexOf("Diamond")];
  for (const material of TOOL_DIAMOND_TIER_MATERIALS) { data.materials.push(material); data.durability.push(diamond); }
}

function normaliseMaterial(material) { return material.endsWith(" Wood") ? "Wood" : material; }
function isValidItem(text) {
  if (typeof text != "string") return false;
  const parts = text.trim().split(" ");
  for (let i = 1; i <= Math.min(3, parts.length); i++) {
    const itemType = parts.slice(-i).join(" ");
    const material = normaliseMaterial(parts.slice(0, parts.length - i).join(" "));
    if (ITEM_DATA[itemType]?.materials.includes(material)) return true;
  }
  return false;
}
function getDurability(text) {
  if (typeof text != "string") return null;
  const parts = text.trim().split(" ");
  for (let i = 1; i <= Math.min(3, parts.length); i++) {
    const itemType = parts.slice(-i).join(" ");
    const material = normaliseMaterial(parts.slice(0, parts.length - i).join(" "));
    const item = ITEM_DATA[itemType];
    if (item) { const index = item.materials.indexOf(material); if (index !== -1) return item.durability[index]; }
  }
  return "---";
}
function durabilityColour(fraction) {
  if (fraction > 0.6) return "#1B9E2B";
  if (fraction > 0.3) return "#FFFF00";
  return "#FF0000";
}
function applyDurabilityLoss(p, slot, item, max) {
  let d = item.attributes?.customAttributes?.durability ?? max;
  d -= 1;
  if (d <= 0) { api.setItemSlot(p, slot, "Air"); return; }
  const fraction = d / max;
  const bar = { fraction, colour: durabilityColour(fraction) };
  const build = (withBar) => {
    const attributes = { ...(item.attributes ?? {}) };
    attributes.customAttributes = { ...(item.attributes?.customAttributes ?? {}), durability: d };
    delete attributes.customAttributes.bar;
    delete attributes.bar;
    attributes.customDescription = `Durability: ${d}/${max}`;
    if (withBar && BAR_MODE === "custom") attributes.customAttributes.bar = bar;
    if (withBar && BAR_MODE === "top") attributes.bar = bar;
    return attributes;
  };
  try { api.setItemSlot(p, slot, item.name, item.amount, build(BAR_MODE !== "off")); }
  catch (e) { api.setItemSlot(p, slot, item.name, item.amount, build(false)); }
}
function heldDurability(p) {
  let s = api.getSelectedInventorySlotI(p);
  let item = api.getItemSlot(p, s);
  if (!item || !isValidItem(item.name)) return;
  let max = getDurability(item.name);
  if (max === "---") return;
  applyDurabilityLoss(p, s, item, max);
}
function armorDurability(p) {
  for (let i = 46; i < 51; i++) {
    let item = api.getItemSlot(p, i);
    if (!item) continue;
    let max = getDurability(item.name);
    if (max === "---") continue;
    applyDurabilityLoss(p, i, item, max);
  }
}
function gliderDurability(p) {
  let slot = api.getSelectedInventorySlotI(p);
  let item = api.getItemSlot(p, slot);
  if (!item || !item.name.includes("Hang Glider") || api.getBlockTypesPlayerStandingOn(p).length > 0) return;
  let max = getDurability(item.name);
  if (max === "---") return;
  applyDurabilityLoss(p, slot, item, max);
}
ticks = 0;
tick = function () {
  if (++ticks % Math.round(GLIDER_DURABILITY_INTERVAL / 50) == 0) api.getPlayerIds().forEach(gliderDurability);
};
function onPlayerJoin(p) { api.setClientOption(p, "crosshairText", ""); }
function onPlayerDamagingOtherPlayer(p, o, d, i) {
  if (i.includes("Potion")) return;
  armorDurability(o);
  heldDurability(p);
}
function onPlayerDamagingMob(p) { heldDurability(p); }
function onMobDamagingPlayer(_, p, d, i) {
  if (i.includes("Potion")) return;
  armorDurability(p);
}
function onPlayerChangeBlock(p) { if (!api.getHeldItem(p)?.name?.includes("Hang Glider")) heldDurability(p); }
