// sub to @butfriedeggies

const crystal = "Magenta Portal"
const base = "Obsidian"
const anchorBase = "Black Concrete"
const anchorFull = "Black Neon"
const chargeItem = "Moonstone"
const totemItem = "Gold Spade"

const dmgRadius = 4
const destRadius = 3
const respawns = {}

// sub to @butfriedeggies
const checkSight = (ex, ey, ez, px, py, pz) => {
    const dx = px - ex
    const dy = py - ey
    const dz = pz - ez
    const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz)) * 2)
    if (steps === 0) return true
    for (let i = 1; i < steps; i++) {
        const cx = Math.floor(ex + dx * (i / steps))
        const cy = Math.floor(ey + dy * (i / steps))
        const cz = Math.floor(ez + dz * (i / steps))
        if (api.getBlockSolidity(cx, cy, cz)) return false
    }
    return true
}

// sub to @butfriedeggies
const destroyArea = (ex, ey, ez) => {
    for (let x = -destRadius; x <= destRadius; x++) {
        for (let y = -destRadius; y <= destRadius; y++) {
            for (let z = -destRadius; z <= destRadius; z++) {
                if (x * x + y * y + z * z <= destRadius * destRadius) {
                    const bx = Math.floor(ex + x)
                    const by = Math.floor(ey + y)
                    const bz = Math.floor(ez + z)
                    const block = api.getBlock(bx, by, bz)
                    if (block !== "Air" && block !== "Obsidian" && block !== "Bedrock" && block !== "Water" && block !== "Lava") {
                        api.setBlock(bx, by, bz, "Air")
                    }
                }
            }
        }
    }
}

// sub to @butfriedeggies
const explode = (x, y, z, pId, isAnchor) => {
    const ex = x + 0.5
    const ey = y + 0.5
    const ez = z + 0.5

    const maxDmg = isAnchor ? 200 : 100
    const kbForce = isAnchor ? 16 : 12
    const pCol = isAnchor ? [50, 0, 100, 1] : [255, 50, 200, 1]

    api.playParticleEffect({
        texture: isAnchor ? "square_particle" : "critical_hit",
        pos1: [x - 2, y - 2, z - 2], pos2: [x + 3, y + 3, z + 3],
        dir1: [-3, -3, -3], dir2: [3, 3, 3],
        minLifeTime: 0.3, maxLifeTime: 0.7,
        minSize: 0.8, maxSize: 2.0,
        minEmitPower: 5, maxEmitPower: 10,
        gravity: [0, -1, 0], manualEmitCount: 100,
        colorGradients: [{ timeFraction: 0, minColor: pCol, maxColor: [255, 255, 255, 1] }],
        velocityGradients: [{ timeFraction: 0, factor: 1, factor2: 1 }],
        blendMode: 1, hideDist: 150
    })

    api.broadcastSound("cannonFire1", 1, isAnchor ? 0.7 : 0.9, { playerIdOrPos: [ex, ey, ez] })
    if (isAnchor) {
        api.broadcastSound("explosion", 1, 0.5, { playerIdOrPos: [ex, ey, ez] })
        destroyArea(ex, ey, ez)
    }

    const players = api.getPlayerIds()
    for (const tid of players) {
        if (api.isAlive(tid)) {
            const pos = api.getPosition(tid)
            if (pos) {
                const px = pos[0], py = pos[1] + 1, pz = pos[2]
                const dx = px - ex, dy = py - ey, dz = pz - ez
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)

                if (dist <= dmgRadius) {
                    const hasSight = checkSight(ex, ey, ez, px, py, pz)
                    const standingOn = api.getBlockCoordinatesPlayerStandingOn(tid)
                    const isAirborne = (!standingOn || standingOn.length === 0)

                    let frac = 1 - (dist / dmgRadius)
                    if (!hasSight) frac *= 0.5

                    let rawDamage = maxDmg * frac
                    if (isAirborne) rawDamage *= 2

                    const dmg = Math.floor(rawDamage)
                    if (dmg > 0) {
                        api.attemptApplyDamage({
                            eId: pId,
                            hitEId: tid,
                            attemptedDmgAmt: dmg,
                            withItem: isAnchor ? "Anchor" : "Crystal",
                            isTrueDamage: false
                        })
                    }

                    if (dist > 0) {
                        const kb = kbForce * frac
                        api.applyImpulse(tid, (dx / dist) * kb, ((dy / dist) * kb) + 6, (dz / dist) * kb)
                    }
                }
            }
        }
    }
}

// sub to @butfriedeggies
onPlayerChangeBlock = (pId, x, y, z, fromB, toB, drop) => {
    if (toB === crystal) {
        const bot = api.getBlock(x, y - 1, z)
        if (bot !== base && bot !== "Bedrock") {
            api.sendMessage(pId, "Crystals require Obsidian or Bedrock below!", { color: "red" })
            return "preventChange"
        }
    }

    if (toB === chargeItem) {
        const adj = [
            api.getBlock(x+1, y, z), api.getBlock(x-1, y, z),
            api.getBlock(x, y+1, z), api.getBlock(x, y-1, z),
            api.getBlock(x, y, z+1), api.getBlock(x, y, z-1)
        ]
        if (adj.includes(anchorBase) || adj.includes(anchorFull)) {
            return "preventChange"
        }
    }

    if (fromB === crystal && toB === "Air") {
        explode(x, y, z, pId, false)
        return "preventDrop"
    }
    if ((fromB === anchorBase || fromB === anchorFull) && toB === "Air") {
        explode(x, y, z, pId, true)
        return "preventDrop"
    }
}

// sub to @butfriedeggies
onPlayerAttemptAltAction = (pId, x, y, z, block) => {
    if (block === crystal) {
        api.setBlock(x, y, z, "Air")
        explode(x, y, z, pId, false)
        return "preventAction"
    }

    if (block === anchorBase || block === anchorFull) {
        if (api.isPlayerCrouching(pId)) {
            respawns[pId] = [x + 0.5, y + 1, z + 0.5]
            api.sendMessage(pId, "Respawn Set!", { color: "lime", fontWeight: "bold" })
            api.playSound(pId, "levelup", 1, 1, { playerIdOrPos: [x,y,z] })
            return "preventAction"
        }

        const held = api.getHeldItem(pId)

        if (block === anchorBase) {
            if (held && held.name === chargeItem && held.amount > 0) {
                api.removeItemName(pId, chargeItem, 1)

                let data = api.getBlockData(x, y, z) || { c: 0 }
                data.c += 1

                if (data.c >= 4) {
                    api.setBlock(x, y, z, anchorFull)
                    api.broadcastSound("levelup", 1, 0.5, { playerIdOrPos: [x,y,z] })

                    api.playParticleEffect({
                        texture: "generic_2",
                        pos1: [x, y, z], pos2: [x+1, y+1, z+1],
                        dir1: [0, 1, 0], dir2: [0, 2, 0],
                        minLifeTime: 0.5, maxLifeTime: 1.0,
                        minSize: 0.5, maxSize: 1.0,
                        minEmitPower: 3, maxEmitPower: 5,
                        manualEmitCount: 20, gravity: [0, 0, 0],
                        colorGradients: [{ timeFraction: 0, minColor: [100, 0, 200, 1], maxColor: [200, 0, 255, 1] }],
                        velocityGradients: [{ timeFraction: 0, factor: 1, factor2: 1 }],
                        blendMode: 1, hideDist: 100
                    })
                } else {
                    api.setBlockData(x, y, z, data)
                    api.broadcastSound("exp_collect", 1, 1 + (data.c * 0.2), { playerIdOrPos: [x,y,z] })
                }
                return "preventAction"
            }
        }

        if (block === anchorFull && !api.isPlayerCrouching(pId)) {
            api.setBlock(x, y, z, "Air")
            explode(x, y, z, pId, true)
            return "preventAction"
        }
    }
}

// sub to @butfriedeggies
onAttemptKillPlayer = (killedPlayer, attackerId) => {
    let hasTotemInHotbar = false;

    // Slots 0 to 9 are the player's hotbar slots
    for (let i = 0; i < 10; i++) {
        const item = api.getItemSlot(killedPlayer, i);
        if (item && item.name === totemItem) {
            hasTotemInHotbar = true;
            break;
        }
    }

    if (hasTotemInHotbar) {
        api.removeItemName(killedPlayer, totemItem, 1)

        api.setHealth(killedPlayer, 30)
        api.setShieldAmount(killedPlayer, 50)

        api.applyEffect(killedPlayer, "Speed", 5000, {})
        api.applyEffect(killedPlayer, "Health Regen", 5000, {})

        const pos = api.getPosition(killedPlayer)
        if (pos) {
            api.broadcastSound("levelup", 1, 0.6, { playerIdOrPos: pos })
            api.playParticleEffect({
                texture: "glint",
                pos1: [pos[0]-1, pos[1], pos[2]-1],
                pos2: [pos[0]+1, pos[1]+2, pos[2]+1],
                dir1: [0, 1, 0], dir2: [0, 3, 0],
                minLifeTime: 0.5, maxLifeTime: 1.5,
                minSize: 0.8, maxSize: 2.0,
                minEmitPower: 3, maxEmitPower: 6,
                manualEmitCount: 60, gravity: [0, -0.5, 0],
                colorGradients: [{ timeFraction: 0, minColor: [255, 200, 0, 1], maxColor: [255, 255, 100, 1] }],
                velocityGradients: [{ timeFraction: 0, factor: 1, factor2: 1 }],
                blendMode: 1, hideDist: 100
            })
        }

        api.sendMessage(killedPlayer, "Your Golden Shovel Totem saved you!", { color: "yellow", fontWeight: "bold" })
        api.sendFlyingMiddleMessage(killedPlayer, ["Totem Activated!"], 50)

        return "preventDeath"
    }
}

// sub to @butfriedeggies
onRespawnRequest = (pId) => {
    if (respawns[pId]) return respawns[pId]
}
