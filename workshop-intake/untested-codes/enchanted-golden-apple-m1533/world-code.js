onPlayerFinishChargingItem = (id) => {
  let item = api.getHeldItem(id);

  if (!item) return;

  if (
    item.customDisplayName !== "Enchanted Golden Apple" &&
    item.name !== "Apple"
  ) return;

  api.applyEffect(id, "Health Regen", 20000, { inbuiltLevel: 2 });
  api.applyEffect(id, "Damage Reduction", 60000, { inbuiltLevel: 1 });
  api.applyEffect(id, "Heat Resistance", 60000, { inbuiltLevel: 1 });

  api.setShieldAmount(id, 40);
};
