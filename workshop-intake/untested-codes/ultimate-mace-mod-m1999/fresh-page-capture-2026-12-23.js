maceState = {};
maceActiveHits = {};

MACE_STATS = {
    Wood:      { bounce: 2,  perBlock: 0.5, maxDmg: 30  },
    Stone:     { bounce: 3,  perBlock: 1.0, maxDmg: 50  },
    Iron:      { bounce: 5,  perBlock: 1.5, maxDmg: 80  },
    Gold:      { bounce: 7,  perBlock: 2.0, maxDmg: 100 },
    Diamond:   { bounce: 11, perBlock: 2.5, maxDmg: 200 },
    Moonstone: { bounce: 14, perBlock: 2.5, maxDmg: 500 }
};

doShockwave = (attackerId, impactPos, fallDist, growth) => {
    const scale = Math.max(1, Math.min(3.5, Math.log10(fallDist + 0.2) * (0.8 + growth * 0.2)));
    const radiusSq = (3.5 * scale) * (3.5 * scale);

    const targets = [...api.getPlayerIds(), ...api.getMobIds()];
    for (const id of targets) {
        if (id === attackerId) continue;
        const pos = api.getPosition(id);
        const dx = pos[0] - impactPos[0];
        const dz = pos[2] - impactPos[2];
        const distSq = dx * dx + dz * dz;
        if (distSq > 0 && distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            api.applyImpulse(id,
                (dx / dist) * 8 * scale,
                5 * scale,
                (dz / dist) * 8 * scale
            );
        }
    }

    api.playParticleEffect({
        pos1: [impactPos[0] - 0.1, impactPos[1] + 0.1, impactPos[2] - 0.1],
        pos2: [impactPos[0] + 0.1, impactPos[1] + 0.3, impactPos[2] + 0.1],
        texture: "square_particle",
        dir1: [-2 * scale, 1 * scale, -2 * scale],
        dir2: [ 2 * scale, 2 * scale,  2 * scale],
        minLifeTime: 0.3,
        maxLifeTime: 0.5 + (scale * 0.2),
        minEmitPower: 3 * scale,
        maxEmitPower: 6 * scale,
        minSize: 0.15 * scale,
        maxSize: 0.25 * scale,
        manualEmitCount: Math.floor(15 * scale * (growth * 0.5 + 0.5)),
        gravity: [0, -15, 0],
        velocityGradients: [
            { timeFraction: 0, factor: 1,   factor2: 1   },
            { timeFraction: 1, factor: 0.1, factor2: 0.1 }
        ],
        colorGradients: [
            {
                timeFraction: 0,
                minColor: [120, 85,  50,  255],
                maxColor: [155, 115, 70,  255]
            },
            {
                timeFraction: 1,
                minColor: [90,  60,  30,  180],
                maxColor: [115, 80,  45,  0  ]
            }
        ],
        blendMode: 1,
        hideDist: 48
    });
};

tick = (dt) => {
    for (const pId of api.getPlayerIds()) {
        const pos = api.getPosition(pId);
        const standingOn = api.getBlockCoordinatesPlayerStandingOn(pId);
        const grounded = standingOn && standingOn.length > 0;

        if (!maceState[pId]) {
            maceState[pId] = { peak: pos[1], wasAirborne: false, preVel: [0, 0] };
        }
        const state = maceState[pId];

        if (!grounded) {
            state.peak = Math.max(state.peak, pos[1]);
            state.wasAirborne = true;
            const v = api.getVelocity(pId);
            state.preVel = [v[0], v[2]];
        } else {
            state.peak = pos[1];
            state.wasAirborne = false;
        }

        if (maceActiveHits[pId]) {
            maceActiveHits[pId]--;
            if (maceActiveHits[pId] <= 0) {
                api.setClientOption(pId, "invincible", false);
                delete maceActiveHits[pId];
            }
        }
    }
};

handleMaceHit = (attackerId, targetId, damage) => {
    if (attackerId === targetId) return damage;

    const held = api.getHeldItem(attackerId);
    if (!held || !held.name.includes("Mace")) return damage;

    const state = maceState[attackerId];
    if (!state || !state.wasAirborne) return damage;

    const pos = api.getPosition(attackerId);
    const fallDist = state.peak - pos[1];

    if (fallDist <= 1.5) return damage;

    const currentVel = api.getVelocity(attackerId);
    if (currentVel[1] > 0) return damage;

    let stats = MACE_STATS.Wood;
    for (const mat in MACE_STATS) {
        if (held.name.includes(mat)) stats = MACE_STATS[mat];
    }

    api.setClientOption(attackerId, "invincible", true);
    maceActiveHits[attackerId] = 6;
    api.setPosition(attackerId, pos[0], pos[1] + 0.2, pos[2]);

    const baseMaceDamage = 6;
    const fallBonus = fallDist * stats.perBlock;
    let totalMaceDamage = Math.min(baseMaceDamage + fallBonus, stats.maxDmg);

    const launchVelY = Math.sqrt(2 * 32 * stats.bounce);
    api.setVelocity(attackerId, state.preVel[0], launchVelY, state.preVel[1]);

    doShockwave(attackerId, api.getPosition(targetId), fallDist, stats.perBlock);

    state.peak = pos[1] + stats.bounce;
    state.wasAirborne = true;

    return Math.max(Math.floor(totalMaceDamage), Math.floor(damage));
};

/* =========================
   RECIPES
========================= */
recipe = (pId, input) => {
    const [left, right] = input.split("=").map(s => s.trim());

    const tokens = left.split(" ");
    const requires = [];
    let i = 0;
    while (i < tokens.length) {
        const amt = parseInt(tokens[i], 10);
        if (isNaN(amt)) { i++; continue; }
        i++;
        const nameParts = [];
        while (i < tokens.length && isNaN(parseInt(tokens[i], 10))) {
            nameParts.push(tokens[i]);
            i++;
        }
        requires.push({ items: [nameParts.join(" ").trim()], amt });
    }

    const rightTokens = right.split(" ");
    const produces = parseInt(rightTokens[0], 10);
    const productName = rightTokens.slice(1).join(" ").trim();

    api.editItemCraftingRecipes(pId, productName, [{
        requires,
        produces,
        station: "Workbench"
    }]);
};

onPlayerJoin = (pId) => {
    recipe(pId, "1 Block of Moonstone 1 Moonstone Explosive 1 Fat Brown Mushroom 1 Knight Heart = 1 Moonstone Mace");
    recipe(pId, "1 Block of Diamond 1 Moonstone Explosive 1 Fat Brown Mushroom 1 Knight Heart = 1 Diamond Mace");
    recipe(pId, "1 Block of Gold 1 Moonstone Explosive 1 Fat Brown Mushroom 1 Knight Heart = 1 Gold Mace");
    recipe(pId, "1 Block of Iron 1 Moonstone Explosive 1 Fat Brown Mushroom 1 Knight Heart = 1 Iron Mace");
    recipe(pId, "1 Smooth Stone 1 Moonstone Explosive 1 Fat Brown Mushroom 1 Knight Heart = 1 Stone Mace");
    recipe(pId, "9 Maple Log 1 Moonstone Explosive 1 Fat Brown Mushroom 1 Knight Heart = 1 Wood Mace");
};

/* =========================
   EVENTS
========================= */
onPlayerLeave = (pId) => {
    delete maceState[pId];
    delete maceActiveHits[pId];
};

onPlayerDamagingMob = (p, m, d) => handleMaceHit(p, m, d);
onPlayerDamagingOtherPlayer = (a, v, d) => handleMaceHit(a, v, d);
