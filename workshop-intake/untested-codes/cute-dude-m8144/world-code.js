/* Cleo: made with MESHFORGE.
   Click this code block to spawn the NPC. Click it again to remove it. */
const CONFIG = {
    name: "",
    size: 1,
    pose: "standing",
    textures: {
        skin: "skin_1_0",
        eyes: "eyes_11",
        eyebrows: "eyebrows_1_0",
        shoes: "shoes_17_0",
        body: "body_10_1",
        legs: "legs_17_0",
        head: "goblin_goggles",
        hat: "hat_28_0"
    },
    lift: 0,
    attachments: [
        { node: "TorsoNode", type: "BloxdBlock", opts: { blockName: "Draugr Huntress Spawn Orb", size: 0.25 }, offset: [0, 0.5, 0.065], rotation: [0, 0, 0] },
        { node: "ArmLeftMesh", type: "BloxdBlock", opts: { blockName: "Green Neon", size: 0.125 }, offset: [-0.0625, 0.25, 0.0625], rotation: [0, 0, 0] },
        { node: "ArmRightMesh", type: "BloxdBlock", opts: { blockName: "Green Neon", size: 0.125 }, offset: [0.0625, 0.25, 0.0625], rotation: [0, 0, 0] },
        { node: "LegRightMesh", type: "BloxdBlock", opts: { blockName: "Black Baked Clay", size: [0.125, 2.625, 0.125] }, offset: [0.5, -0.0625, 0.0625], rotation: [1.309, 0, 0] },
        { node: "LegLeftMesh", type: "BloxdBlock", opts: { blockName: "Wheat", size: [0.375, 0.375, 0.6875] }, offset: [0.25, -0.4, -1.1875], rotation: [0, 1.5708, -1.0472] }
    ]
}

/* Remembers what each code block spawned, by the block's position. */
forgedNpcs = typeof forgedNpcs === "undefined" ? {} : forgedNpcs
const blockKey = thisPos.join(",")
const tell = (text, color) => api.sendMessage(myId, text, { color: color })

const removeNpc = (ids) => {
    let removed = 0
    for (const id of ids) {
        if (api.deleteMeshEntity(id)) removed++
    }
    return removed
}

const spawnNpc = () => {
    /* Stand on top of the code block. A person mesh is placed by its feet. */
    const npcId = api.attemptCreateMeshEntity("Person", { size: CONFIG.size, pose: CONFIG.pose, textures: CONFIG.textures }, CONFIG.name)
    if (!npcId) return null
    const ids = [npcId]
    api.setPosition(npcId, thisPos[0] + 0.5, thisPos[1] + 1 + CONFIG.lift, thisPos[2] + 0.5)
    for (const part of CONFIG.attachments) {
        api.updateEntityNodeMeshAttachment(npcId, part.node, part.type, part.opts, part.offset, part.rotation)
    }
    return { ids: ids }
}

const previous = forgedNpcs[blockKey]
delete forgedNpcs[blockKey]
if (previous && removeNpc(previous) > 0) {
    tell("NPC removed.", "orange")
} else {
    /* Nothing was there (first click, or the old one was already gone): spawn a fresh one. */
    const spawned = spawnNpc()
    if (spawned) {
        forgedNpcs[blockKey] = spawned.ids
        tell("NPC spawned.", "lime")
    } else {
        tell("Could not spawn the NPC: the world's mesh entity limit is reached.", "red")
    }
}
