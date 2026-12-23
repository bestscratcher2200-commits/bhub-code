// Source: https://bloxdhub.com/workshop/blood-m1230/code
// Complete World Code joined from both live-page chunks.
const damageBursts = new Map(); // victimId -> { remainingTicks, baseOpts, lastDamageTime, hasSlowness, damageCount, lastStaticParticleTime }
function handleDamageBurst(attacker, victim, damageDealt, withItem) {
  const ticksPer3Hp = 4;
  const totalTicks = Math.max(4, Math.floor(damageDealt / 3) * ticksPer3Hp);
  const existing = damageBursts.get(victim) || { remainingTicks: 0, baseOpts: null, lastDamageTime: 0, hasSlowness: false, damageCount: 0, lastStaticParticleTime: 0 };
  existing.remainingTicks = Math.max(existing.remainingTicks, totalTicks);
  existing.lastDamageTime = Date.now();
  existing.lastStaticParticleTime = Date.now();
  if (!existing.hasSlowness) {
    const bleedDuration = totalTicks * 50;
    api.applyEffect(victim, "Slowness", bleedDuration, { icon: "Slowness", displayName: "Bleeding" });
    existing.hasSlowness = true;
  }
  api.applyHealthChange(victim, -5, attacker, true);
  existing.damageCount++;
  const dirOffset = (damageDealt / 3) * 0.1;
  const directionModifier = existing.damageCount * 0.1;
  existing.baseOpts = {
    texture: "square_particle",
    dir1: [-1.5 - dirOffset - directionModifier, -0.2 - dirOffset - directionModifier, -1.5 - dirOffset - directionModifier],
    dir2: [1.5 + dirOffset + directionModifier, 0.2 + dirOffset + directionModifier, 1 + dirOffset + directionModifier],
    minLifeTime: 1.0, maxLifeTime: 2.5, minEmitPower: 1, maxEmitPower: 2,
    minSize: 0.01, maxSize: 0.3, manualEmitCount: 3 + existing.damageCount,
    gravity: [0, -8, 0],
    colorGradients: [{ timeFraction: 0, minColor: [139, 0, 0, 1], maxColor: [80, 0, 0, 1] }],
    velocityGradients: [{ timeFraction: 0, factor: 1, factor2: 1 }], blendMode: 1,
  };
  damageBursts.set(victim, existing);
}
function createDeathParticles(victimId) {
  let [x, y, z] = api.getPosition(victimId);
  const entityType = api.getEntityType(victimId);
  let isOnBlock = false;
  let groundY = y;
  if (entityType === "Player") {
    const standingBlocks = api.getBlockCoordinatesPlayerStandingOn(victimId);
    isOnBlock = standingBlocks && standingBlocks.length > 0;
  } else {
    const blockBelow = api.getBlock(Math.floor(x), Math.floor(y - 0.5), Math.floor(z));
    isOnBlock = blockBelow !== "Air";
  }
  for (let checkY = Math.floor(y - 0.5); checkY >= y - 10; checkY--) {
    const block = api.getBlock(Math.floor(x), checkY, Math.floor(z));
    if (block !== "Air") { groundY = checkY + 1; isOnBlock = true; break; }
  }
  if (isOnBlock) {
    for (let i = 0; i < 40; i++) {
      const xOffset = (Math.random() - 0.5) * 2;
      const zOffset = (Math.random() - 0.5) * 2;
      api.playParticleEffect({
        texture: "square_particle", dir1: [0, 0, 0], dir2: [0, 0, 0],
        pos1: [x + xOffset, groundY, z + zOffset], pos2: [x + xOffset, groundY, z + zOffset],
        minLifeTime: 35.0, maxLifeTime: 40.0, minEmitPower: 0, maxEmitPower: 0,
        minSize: 0.25, maxSize: 0.45, manualEmitCount: 5, gravity: [0, 0, 0],
        colorGradients: [{ timeFraction: 0, minColor: [160, 0, 0, 0.9], maxColor: [110, 0, 0, 0.9] }],
        velocityGradients: [{ timeFraction: 0, factor: 0, factor2: 0 }], blendMode: 1,
      });
    }
  }
}
onPlayerDamagingOtherPlayer = (attackingPlayer, damagedPlayer, damageDealt, withItem, bodyPartHit, damagerDbId) => { handleDamageBurst(attackingPlayer, damagedPlayer, damageDealt, withItem); };
onPlayerDamagingMob = (playerId, mobId, damageDealt, withItem) => { handleDamageBurst(playerId, mobId, damageDealt, withItem); };
onMobDamagingPlayer = (attackingMob, damagedPlayer, damageDealt, withItem) => { handleDamageBurst(attackingMob, damagedPlayer, damageDealt, withItem); };
onMobDamagingOtherMob = (attackingMob, damagedMob, damageDealt, withItem) => { handleDamageBurst(attackingMob, damagedMob, damageDealt, withItem); };
onAttemptKillPlayer = (killedPlayer, attackingLifeform) => { createDeathParticles(killedPlayer); };
onMobKilledPlayer = (attackingMob, killedPlayer, damageDealt, withItem) => { createDeathParticles(killedPlayer); };
onPlayerKilledMob = (playerId, mobId, damageDealt, withItem) => { createDeathParticles(mobId); };
onMobKilledOtherMob = (attackingMob, killedMob, damageDealt, withItem) => { createDeathParticles(killedMob); };
tick = (ms) => {
  const currentTime = Date.now();
  for (const [victimId, burst] of damageBursts.entries()) {
    if (!api.checkValid(victimId)) { damageBursts.delete(victimId); continue; }
    if (currentTime - burst.lastDamageTime >= 500) {
      api.applyHealthChange(victimId, -1, victimId, true);
      burst.lastDamageTime = currentTime;
      if (!api.isAlive(victimId)) { api.removeEffect(victimId, "Slowness"); damageBursts.delete(victimId); continue; }
    }
    if (currentTime - burst.lastStaticParticleTime >= 300) {
      let [x, y, z] = api.getPosition(victimId);
      const entityType = api.getEntityType(victimId);
      let isOnBlock = false;
      if (entityType === "Player") {
        const standingBlocks = api.getBlockCoordinatesPlayerStandingOn(victimId);
        isOnBlock = standingBlocks && standingBlocks.length > 0;
      } else {
        const blockBelow = api.getBlock(Math.floor(x), Math.floor(y - 0.5), Math.floor(z));
        isOnBlock = blockBelow !== "Air";
      }
      if (isOnBlock) {
        if (entityType === "Player") y += 0.1; else y += 0.1;
        for (let i = 0; i < 10; i++) {
          const xOffset = (Math.random() - 0.5) * 1;
          const zOffset = (Math.random() - 0.5) * 1;
          api.playParticleEffect({
            texture: "square_particle", dir1: [0, 0, 0], dir2: [0, 0, 0],
            pos1: [x + xOffset, y, z + zOffset], pos2: [x + xOffset, y, z + zOffset],
            minLifeTime: 35.0, maxLifeTime: 40.0, minEmitPower: 0, maxEmitPower: 0,
            minSize: 0.15, maxSize: 0.25, manualEmitCount: 3, gravity: [0, 0, 0],
            colorGradients: [{ timeFraction: 0, minColor: [180, 0, 0, 0.9], maxColor: [120, 0, 0, 0.9] }],
            velocityGradients: [{ timeFraction: 0, factor: 0, factor2: 0 }], blendMode: 1,
          });
        }
      }
      burst.lastStaticParticleTime = currentTime;
    }
    let [x, y, z] = api.getPosition(victimId);
    const entityType = api.getEntityType(victimId);
    if (entityType === "Player") y += 1.5; else y += 0.3;
    api.playParticleEffect({ ...burst.baseOpts, pos1: [x, y, z], pos2: [x, y, z] });
    burst.remainingTicks--;
    if (burst.remainingTicks <= 0) {
      if (burst.hasSlowness) api.removeEffect(victimId, "Slowness");
      damageBursts.delete(victimId);
    }
  }
};
