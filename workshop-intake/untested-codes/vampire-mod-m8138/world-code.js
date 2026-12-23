onPlayerChat = (playerId, msg) => {
    if (msg.trim() === "!blood") {

        // 🩸 BLOOD ARMOR

        api.giveItem(playerId, "Black Wood Chestplate", 1, {
            customDisplayName: "Blood Coat",
            customAttributes: {
                enchantments: {
                    "Health": 9999999999,
                    "Health Regen": 9999999999
                },
                enchantmentTier: "Tier 5"
            }
        });

        api.giveItem(playerId, "Sanguine Gauntlets", 1, {
            customDisplayName: "Blood Gauntlets",
            customAttributes: {
                enchantments: {
                    "Health": 9999999999,
                    "Health Regen": 9999999999
                },
                enchantmentTier: "Tier 5"
            }
        });

        api.giveItem(playerId, "Black Wood Leggings", 1, {
            customDisplayName: "Blood Leggings",
            customAttributes: {
                enchantments: {
                    "Health": 9999999999,
                    "Health Regen": 9999999999
                },
                enchantmentTier: "Tier 5"
            }
        });

        api.giveItem(playerId, "Sanguine Boots", 1, {
            customDisplayName: "Blood Boots",
            customAttributes: {
                enchantments: {
                    "Health": 9999999999,
                    "Health Regen": 9999999999
                },
                enchantmentTier: "Tier 5"
            }
        });

        // 👑 VAMPIRE LORD TITLE

        api.setTargetedPlayerSettingForEveryone(
            playerId,
            "nameTagInfo",
            {
                content: [{
                    str: api.getEntityName(playerId),
                    style: { color: "#ff3333" }
                }],
                subtitle: [{
                    str: "👑 VAMPIRE LORD 🦇",
                    style: { color: "#bb33ff" }
                }],
                backgroundColor: "#180018"
            },
            true
        );

        // 🌌 VAMPIRE PARTICLES

        let pos = api.getPosition(playerId);

        api.playParticleEffect({
            presetId: "aura",
            pos1: [pos[0] - 1, pos[1], pos[2] - 1],
            pos2: [pos[0] + 1, pos[1] + 2, pos[2] + 1]
        });

        api.playParticleEffect({
            presetId: "purpleFirecrackerLarge",
            pos1: pos,
            pos2: [pos[0], pos[1] + 2, pos[2]]
        });

        api.sendMessage(
            playerId,
            "🩸 THE VAMPIRE LORD HAS AWAKENED!"
        );

        return false;
    }
};
