// Store the cooldowns for each player
const orbitalCooldowns = {};

// --- 1. STRIKE ON PLAYERS ---
onPlayerDamagingOtherPlayer = (attackingPlayer, damagedPlayer, damageDealt, withItem) => {
    if (withItem === "Master Rod") {
        if (checkCooldown(attackingPlayer)) {
            let vPos = api.getPosition(damagedPlayer);
			let attacker = api.getEntityName(attackingPlayer);
			let damaged = api.getEntityName(damagedPlayer);

            api.sendMessage(attackingPlayer, "🛰️ You have ORBITAL STRIKED " + damaged + "!", {color: "#FF8000"});
            api.sendMessage(damagedPlayer, "⚠️ You were ORBITAL STRIKED by " + attacker + "!", {color: "#FF0000"});

            triggerOrbitalStrike(attackingPlayer, damagedPlayer, vPos);
        }
        return "preventDamage";
    }
};

// --- 2. STRIKE ON MOBS ---
onPlayerDamagingMob = (playerId, mobId, damageDealt, withItem) => {
    if (withItem === "Master Rod") {
        if (checkCooldown(playerId)) {
            let mPos = api.getPosition(mobId);
			let animal = api.getEntityName(mobId);
            api.sendMessage(playerId, "🛰️ Target Eliminated: " + animal, {color: "#FF8000"});
            triggerOrbitalStrike(playerId, mobId, mPos);
        }
        return "preventDamage";
    }
};

// --- 3. COOLDOWN & EFFECT LOGIC ---
function checkCooldown(playerId) {
    const now = Date.now();
    const cooldownTime = 5000; // 30 seconds

    if (orbitalCooldowns[playerId] && (now - orbitalCooldowns[playerId]) < cooldownTime) {
        const remaining = Math.ceil((cooldownTime - (now - orbitalCooldowns[playerId])) / 1000);
        api.sendMessage(playerId, "⏳ Orbital Strike cooling down... (" + remaining + "s)", {color: "#FFFF00"});
        return false;
    }

    // Update the last used time
    orbitalCooldowns[playerId] = now;

    // Apply the visual status effect to the player's UI
    api.applyEffect(playerId, "Orbital Strike Cooldown", cooldownTime, {icon: "Master Rod"});

    return true;
}

// --- 4. SHARED STRIKE LOGIC ---
function triggerOrbitalStrike(attackerId, targetId, pos) {
    let [tx, ty, tz] = pos;
    let radius = 4;

    // ORANGE BEAM EFFECT
    api.playParticleEffect({
        dir1: [0, -1, 0], dir2: [0, -1, 0],
        pos1: [tx, ty + 35, tz], pos2: [tx, ty, tz],
        texture: "generic_2", minLifeTime: 0.2, maxLifeTime: 0.4,
        minEmitPower: 5, maxEmitPower: 12,
        minSize: 15, maxSize: 25, manualEmitCount: 120, gravity: [0, 0, 0],
        colorGradients: [{timeFraction: 0, minColor: [255, 120, 0, 1], maxColor: [255, 255, 255, 1]}],
        velocityGradients: [{timeFraction: 0, factor: 1, factor2: 1}], blendMode: 1
    });

    // MASSIVE EXPLOSION
    api.playParticleEffect({
        dir1: [-15, -5, -15], dir2: [15, 15, 15],
        pos1: [tx, ty, tz], pos2: [tx, ty, tz],
        texture: "generic_2", minLifeTime: 0.1, maxLifeTime: 0.6,
        minEmitPower: 30, maxEmitPower: 65,
        minSize: 12, maxSize: 35, manualEmitCount: 400, gravity: [0, 0, 0],
        colorGradients: [
            {timeFraction: 0, minColor: [255, 255, 255, 1], maxColor: [255, 200, 0, 1]},
            {timeFraction: 0.2, minColor: [255, 100, 0, 1], maxColor: [255, 0, 0, 1]},
            {timeFraction: 1, minColor: [30, 30, 30, 0], maxColor: [0, 0, 0, 0]}
        ],
        velocityGradients: [{timeFraction: 0, factor: 1, factor2: 2}], blendMode: 1
    });

    // SPHERICAL CRATER
    for (let ox = -radius; ox <= radius; ox++) {
        for (let oy = -radius; oy <= radius; oy++) {
            for (let oz = -radius; oz <= radius; oz++) {
                let distance = Math.sqrt(ox*ox + oy*oy + oz*oz);
                if (distance <= radius) {
                    api.setBlock(Math.floor(tx + ox), Math.floor(ty + oy), Math.floor(tz + oz), "Air");
                }
            }
        }
    }

    api.applyHealthChange(targetId, -500);
}
