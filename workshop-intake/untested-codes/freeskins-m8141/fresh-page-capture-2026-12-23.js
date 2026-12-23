let cosmeticMeshId = {};
let customTexture = {};
function onPlayerJoin(pId) {
    let id = api.attemptCreateMeshEntity("Person", { size: 1, pose: "standing", textures: {} }, api.getEntityName(pId));
    api.addFollowingEntityToPlayer(pId, id, [0, 0, 0], true);
    cosmeticMeshId[pId] = id;
    customTexture[pId] = {};
    api.setTargetedPlayerSettingForEveryone(pId, "canSee", false, true);
    api.createShopItemForPlayer(pId, "Customize", "Skin", {
        image: "../../../textures/charSkins/previews/character_nova_preview.png",
        buyButtonText: "Apply",
        customTitle: "Skins",
        description: "Choose skin name you want to apply:",
        userInput: { type: "dropdown", dropdownOptions: Object.keys(presets) }
    });
}

function onPlayerBoughtShopItem(pId, cK, iK, item, uI) {
    api.setTargetedPlayerSettingForEveryone(pId, "canSee", false, true);
    if (cK === "Customize" && iK === "Skin") {
        applyPreset(pId, uI);
    }
}

function putTexture(pId, type, texture) {
    customTexture[pId][type] = texture;
    api.updateMeshEntity(cosmeticMeshId[pId], "Person", { size: 1, pose: "standing", textures: customTexture[pId] });
}

function onPlayerLeave(pId) {
    api.deleteMeshEntity(cosmeticMeshId[pId]);
    delete cosmeticMeshId[pId];
    delete customTexture[pId];
}

const presets = {
    alice: {
        skin: "skin_0_0",
        hat: "hat_0_2",
        head: "head_8_0",
        eyebrows: "eyebrows_2_0",
        eyes: "eyes_5_4",
        back: "back_none",
        body: "body_7_4",
        legs: "legs_3_0",
        shoes: "shoes_3_0"
    },
    roy: {
        skin: "skin_0_14",
        hat: "hat_1_0",
        head: "head_10_0",
        eyebrows: "eyebrows_2_0",
        eyes: "eyes_0_2",
        back: "back_none",
        body: "body_8_0",
        legs: "legs_4_2",
        shoes: "shoes_4_5"
    },
    ela: {
        skin: "skin_0_3",
        hat: "hat_none",
        head: "head_11_6",
        eyebrows: "eyebrows_0",
        eyes: "eyes_0_1",
        back: "back_none",
        body: "body_9_0",
        legs: "legs_5_0",
        shoes: "shoes_5_0"
    },
    tilly: {
        skin: "skin_0_15",
        hat: "hat_2_0",
        head: "head_12_1",
        eyebrows: "eyebrows_0",
        eyes: "eyes_0_0",
        back: "back_none",
        body: "body_10_3",
        legs: "legs_6_4",
        shoes: "shoes_0_0"
    },
    harry: {
        skin: "skin_0_12",
        hat: "hat_13_3",
        head: "head_7_2",
        eyebrows: "eyebrows_2_2",
        eyes: "eyes_0_1",
        back: "back_0_3",
        body: "body_11_3",
        legs: "legs_7_3",
        shoes: "shoes_6_3"
    },
    gnome: {
        skin: "skin_0_16",
        hat: "hat_14_6",
        head: "head_13_5",
        eyebrows: "eyebrows_0",
        eyes: "eyes_6_0",
        back: "back_none",
        body: "body_12_6",
        legs: "legs_8_6",
        shoes: "shoes_7_0"
    },
    poppy: {
        skin: "skin_0_3",
        hat: "hat_15_2",
        head: "head_4_0",
        eyebrows: "eyebrows_3_0",
        eyes: "eyes_0_1",
        back: "back_none",
        body: "body_13_3",
        legs: "legs_9_5",
        shoes: "shoes_8_4"
    },
    daisy: {
        skin: "skin_0_18",
        hat: "hat_16_0",
        head: "head_14_4",
        eyebrows: "eyebrows_3_1",
        eyes: "eyes_0_0",
        back: "back_none",
        body: "body_14_3",
        legs: "legs_10_2",
        shoes: "shoes_9_4"
    },
    zara: {
        skin: "skin_1_3",
        hat: "hat_17_3",
        head: "head_0",
        eyebrows: "eyebrows_0",
        eyes: "eyes_6_3",
        back: "back_none",
        body: "body_15_1",
        legs: "legs_11_1",
        shoes: "shoes_10_3"
    },
    nova: {
        skin: "skin_0_10",
        hat: "hat_18_5",
        head: "head_2_4",
        eyebrows: "eyebrows_2_4",
        eyes: "eyes_2_1",
        back: "back_none",
        body: "body_16_5",
        legs: "legs_12_5",
        shoes: "shoes_11_5"
    },
    rex: {
        skin: "skin_1_4",
        hat: "hat_19_4",
        head: "head_15_0",
        eyebrows: "eyebrows_0",
        eyes: "eyes_0_0",
        back: "back_none",
        body: "body_17_0",
        legs: "legs_13_0",
        shoes: "shoes_12_3"
    },
    vex: {
        skin: "skin_0_5",
        hat: "hat_20_4",
        head: "head_9_1",
        eyebrows: "eyebrows_2_1",
        eyes: "eyes_9_0",
        back: "back_1_4",
        body: "body_18_4",
        legs: "legs_12_4",
        shoes: "shoes_13_4"
    }
};

function applyPreset(pId, name) {
    const preset = presets[name];
    if (!preset) {
        api.sendMessage(pId, [{ str: "Preset not found: " + name, style: { color: "Orange" } }]);
        return;
    }

    Object.entries(preset).forEach(([key, value]) => {
        putTexture(pId, key, value);
    });
}

function playerCommand(pId, cmm) {
    let arr = cmm.split(" ");
    if (arr[0] === "skin") { applyPreset(pId, arr[1]); }
}
