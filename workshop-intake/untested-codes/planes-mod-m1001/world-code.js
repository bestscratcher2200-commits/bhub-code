activePlane = {}
isFlying = {}
isAfterburner = {}
isGhost = {}
tickCounter = 0

onPlayerJoin = (playerId) => {
    activePlane[playerId] = null
    isFlying[playerId] = false
    isAfterburner[playerId] = false
    isGhost[playerId] = false
}

onPlayerDropItem = (playerId, x, y, z, itemName) => {
    if (activePlane[playerId] && itemName.includes("Ceramic")) return "preventDrop"
}

onWorldChangeBlock = (x, y, z, fromBlock, toBlock, initiatorDbId) => {
    if (toBlock.includes("Ceramic")) {
        const pId = api.getPlayerIdFromDbId(initiatorDbId)
        if (pId && activePlane[pId]) {
            api.setBlock(x, y, z, "Air")
            return "preventChange"
        }
    }
}

tick = (ms) => {
    tickCounter++
    const players = api.getPlayerIds()
    for (let id of players) {
        const type = activePlane[id]
        if (type && api.playerIsInGame(id)) {
            api.setClientOption(id, "fallDamage", false)
            const face = api.getPlayerFacingInfo(id)
            let speed = 0
            if (isAfterburner[id]) {
                speed = 240
                if (tickCounter % 2 === 0) {
                    const pPos = api.getPosition(id)
                    api.playParticleEffect({
                        texture: "soul_0", pos1: pPos, pos2: pPos,
                        dir1: [-face.dir[0],-face.dir[1],-face.dir[2]], dir2: [-face.dir[0],-face.dir[1],-face.dir[2]],
                        minSize: 6, maxSize: 12, manualEmitCount: 5, minLifeTime: 0.2, maxLifeTime: 0.4,
                        minEmitPower: 15, maxEmitPower: 25, gravity: [0,0,0], blendMode: 1, hideDist: 200,
                        colorGradients: [{ timeFraction: 0, minColor: [255, 100, 0, 1], maxColor: [255, 255, 255, 1] }],
                        velocityGradients: [{ timeFraction: 0, factor: 1, factor2: 1 }]
                    })
                }
            } else if (isFlying[id]) {
                if (type === "F-22 Raptor") speed = 125
                if (type === "B-2 Spirit") speed = 80
                if (type === "A-10 Warthog") speed = 75
                if (type === "Concorde") speed = 170
                if (type === "HH-60 Pave Hawk") speed = 50
                if (type === "C-130 Hercules") speed = 65
                if (type === "Extra 300") speed = 95
                if (type === "Sopwith Camel") speed = 60
            }
            if (speed > 0) api.setVelocity(id, face.dir[0] * speed, face.dir[1] * speed, face.dir[2] * speed)
        }
    }
}
onPlayerAttemptAltAction = (playerId, x, y, z, block) => {
    if (!activePlane[playerId]) return
    const held = api.getHeldItem(playerId)
    if (!held || !held.attributes || !held.attributes.customDisplayName) return

    const slot = api.getSelectedInventorySlotI(playerId)
    api.setItemSlot(playerId, slot, held.name, 1, held.attributes)

    const power = held.attributes.customDisplayName
    const face = api.getPlayerFacingInfo(playerId)
    const ray = api.raycastForBlock(face.camPos, [face.dir[0] * 130, face.dir[1] * 130, face.dir[2] * 130])
    let tx, ty, tz
    if (ray && ray.position) { [tx, ty, tz] = ray.position }
    else { tx = face.camPos[0] + face.dir[0] * 80; ty = face.camPos[1] + face.dir[1] * 80; tz = face.camPos[2] + face.dir[2] * 80; }

    if (power === "Engine Toggle") {
        isFlying[playerId] = !isFlying[playerId]
        if (isFlying[playerId]) isAfterburner[playerId] = false
        api.sendMessage(playerId, isFlying[playerId] ? "ENGINE: ON" : "ENGINE: OFF", { color: "gold" })
        api.playSound(playerId, "heavyAuto_cock_01", 1, 1)
        return "preventAction"
    }

    if (power === "Afterburner") {
        isAfterburner[playerId] = !isAfterburner[playerId]
        if (isAfterburner[playerId]) isFlying[playerId] = false
        api.sendMessage(playerId, isAfterburner[playerId] ? "AFTERBURNER: ACTIVE" : "AFTERBURNER: OFF", { color: "orange" })
        return "preventAction"
    }

    if (power === "Missile Strike" || power === "Tank Buster" || power === "Nuke") {
        let pSize = 30; let pColor = [255, 100, 0, 1]; let dmg = -80; let rad = 25;
        if (power === "Nuke") { pSize = 80; pColor = [20, 20, 20, 1]; dmg = -100; rad = 50; }

        api.playSound(playerId, "cannonFire2", 1, 1)
        api.playParticleEffect({
            texture: "soul_0", pos1: [tx, ty, tz], pos2: [tx, ty, tz],
            dir1: [-1,-1,-1], dir2: [1,1,1], minSize: pSize, maxSize: pSize + 20,
            minLifeTime: 1, maxLifeTime: 2, minEmitPower: 30, maxEmitPower: 50,
            manualEmitCount: 60, gravity: [0,0,0], blendMode: 1, hideDist: 2000,
            colorGradients: [{ timeFraction: 0, minColor: pColor, maxColor: [255, 255, 255, 1] }],
            velocityGradients: [{ timeFraction: 0, factor: 1, factor2: 1 }]
        })
        const enemies = api.getEntitiesInRect([tx-rad, ty-rad, tz-rad], [tx+rad, ty+rad, tz+rad])
        for (let e of enemies) { if (e !== playerId) api.applyHealthChange(e, dmg) }
    }

    if (power === "Rainbow Smoke") {
        api.playParticleEffect({
            texture: "bubble", pos1: [tx, ty, tz], pos2: [tx, ty, tz],
            dir1: [-2,-2,-2], dir2: [2,2,2], minSize: 30, maxSize: 60,
            minLifeTime: 4, maxLifeTime: 8, minEmitPower: 5, maxEmitPower: 15,
            manualEmitCount: 100, gravity: [0, 0.2, 0], blendMode: 1, hideDist: 2500,
            colorGradients: [{ timeFraction: 0, minColor: [0, 255, 255, 1], maxColor: [255, 0, 255, 1] }],
            velocityGradients: [{ timeFraction: 0, factor: 0.1, factor2: 0.1 }]
        })
    }

    if (power === "Air Blast") {
        api.playSound(playerId, "hit1", 1, 0.5)
        api.playParticleEffect({
            texture: "soul_0", pos1: [tx, ty, tz], pos2: [tx, ty, tz],
            dir1: [-5,-5,-5], dir2: [5,5,5], minSize: 40, maxSize: 70,
            minLifeTime: 0.5, maxLifeTime: 1, minEmitPower: 40, maxEmitPower: 80,
            manualEmitCount: 50, gravity: [0,0,0], blendMode: 1, hideDist: 1000,
            colorGradients: [{ timeFraction: 0, minColor: [255, 255, 255, 1], maxColor: [200, 200, 200, 1] }],
            velocityGradients: [{ timeFraction: 0, factor: 1, factor2: 1 }]
        })
        const targets = api.getEntitiesInRect([tx-40, ty-40, tz-40], [tx+40, ty+40, tz+40])
        for (let t of targets) { if (t !== playerId) api.applyImpulse(t, face.dir[0]*200, 40, face.dir[2]*200) }
    }

    if (power === "Medevac") { api.setHealth(playerId, 100); api.playSound(playerId, "levelup", 1, 1); }
    if (power === "Ghost Mode") { isGhost[playerId] = !isGhost[playerId]; api.setPlayerOpacity(playerId, isGhost[playerId] ? 0.05 : 1); }

    return "preventAction"
}
