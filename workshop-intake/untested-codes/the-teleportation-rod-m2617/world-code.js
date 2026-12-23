let swapCooldowns = {}

onPlayerClick = (playerId) => {
   const held = api.getHeldItem(playerId);
    if (!held) return;
    const tpWand = held.name === "Draugr Rod";
    const hasCustomName = held.attributes?.customDisplayName === "Division";
    const hasCustomDescription = held.attributes?.customDescription === "Swap"
    if (!tpWand || !hasCustomName || !hasCustomDescription) return;

    let now = Date.now()

    if (swapCooldowns[playerId] && now < swapCooldowns[playerId]) {
        let timeLeft = Math.ceil((swapCooldowns[playerId] - now) / 1000)

        api.sendMessage(playerId, "Wait " + timeLeft + "s before using again!")
        return
    }

    let myPos = api.getPosition(playerId)

    let players = api.getPlayerIds()
    let targetPlayer = null

    for (let p of players) {
        if (p == playerId) continue

        let pos = api.getPosition(p)

        let dx = pos[0] - myPos[0]
        let dy = pos[1] - myPos[1]
        let dz = pos[2] - myPos[2]

        let distance = Math.sqrt(dx*dx + dy*dy + dz*dz)

        if (distance <= 20) {
            targetPlayer = p
            break
        }
    }

    if (targetPlayer) {
        let targetPos = api.getPosition(targetPlayer)

        api.setPosition(playerId, targetPos[0], targetPos[1], targetPos[2])
        api.setPosition(targetPlayer, myPos[0], myPos[1], myPos[2])

        api.sendFlyingMiddleMessage(playerId,[{str:"\n".repeat(15)},{str:"Swaped",style:{fontSize:"4vh",color:"purple"},}],0)

        swapCooldowns[playerId] = now + 5000
        return
    }

    let mobs = api.getMobIds?.() || []
    let targetMob = null

    for (let mob of mobs) {
        let pos = api.getPosition(mob)

        let dx = pos[0] - myPos[0]
        let dy = pos[1] - myPos[1]
        let dz = pos[2] - myPos[2]

        let distance = Math.sqrt(dx*dx + dy*dy + dz*dz)

        if (distance <= 15) {
            targetMob = mob
            break
        }
    }

    if (targetMob) {
        let mobPos = api.getPosition(targetMob)

        api.setPosition(playerId, mobPos[0], mobPos[1], mobPos[2])
        api.setPosition(targetMob, myPos[0], myPos[1], myPos[2])

        api.sendFlyingMiddleMessage(playerId,[{str:"\n".repeat(15)},{str:"Swaped",style:{fontSize:"4vh",color:"purple"},}],0)

        swapCooldowns[playerId] = now + 5000
    }
}
