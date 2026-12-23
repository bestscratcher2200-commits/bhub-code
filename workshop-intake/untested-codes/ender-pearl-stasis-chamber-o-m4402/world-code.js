let chambers = {}

onPlayerAttemptAltAction = (playerId, x, y, z, block, targetEId) => {

    if (!block || !block.includes("Trapdoor")) return

    let waterY = null
    if (api.getBlock(x, y, z) === "Water") waterY = y
    else if (api.getBlock(x, y - 1, z) === "Water") waterY = y - 1
    else if (api.getBlock(x, y - 2, z) === "Water") waterY = y - 2

    let chamberKey = x + "," + y + "," + z
    let heldItem = api.getHeldItem(playerId)


    if (!chambers[chamberKey]) {
        if (heldItem && heldItem.name === "Moonstone Orb") {


            if (waterY === null) {
                api.sendMessage(playerId, "Brochacho There's No Water Under The Trapdoor vro.", { color: "red" })
                return "preventAction"
            }


            api.removeItemName(playerId, "Moonstone Orb", 1)


            let itemId = api.createItemDrop(
                x + 0.5, waterY + 0.5, z + 0.5,
                "Moonstone Orb", 1, false, {}, 300000, playerId
            )


            if (itemId) {
                let allPlayers = api.getPlayerIds()
                for (let pid of allPlayers) {
                    api.setCantPickUpItem(pid, itemId)
                }
            }


            chambers[chamberKey] = {
                ownerId: playerId,
                itemId: itemId
            }

            api.sendMessage(playerId, "Pearl is ready :D!", { color: "aqua" })
            api.playSound(playerId, "splash1", 1, 1)

            return "preventAction"
        }
    }

    else {

        if (heldItem && heldItem.name === "Moonstone Orb") return

        let chamberData = chambers[chamberKey]
        let ownerId = chamberData.ownerId


        if (chamberData.itemId) {
            api.deleteItemDrop(chamberData.itemId)
        }


        if (api.playerIsInGame(ownerId)) {
            api.setPosition(ownerId, x + 0.5, y + 1, z + 0.5)
            api.sendMessage(ownerId, "You just got pulled :D!", { color: "lime" })
            api.playSound(ownerId, "glass1", 1, 0.5)

            if (playerId !== ownerId) {
                api.sendMessage(playerId, "You activated the stasis chamber :DD!", { color: "lime" })
            }
        } else {
            api.sendMessage(playerId, "The Guy Who Set The Pearl Is Gone ;-;.", { color: "red" })
        }


        delete chambers[chamberKey]


    }
}

onPlayerJoin = (playerId, fromGameReset) => {
    for (let key in chambers) {
        if (chambers[key].itemId) {
            api.setCantPickUpItem(playerId, chambers[key].itemId)
        }
    }
}
