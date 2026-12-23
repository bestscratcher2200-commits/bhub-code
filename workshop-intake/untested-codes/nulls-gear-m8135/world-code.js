onPlayerChat = (playerId, msg) => {
    if (msg.trim() === "!die") {

        api.giveItem(playerId, "Black Wood Helmet", 1, {
            customDisplayName: "NULL Helmet",
            customAttributes: {
                enchantments: {
                    "Health": 999999999,
                    "Health Regen": 9999999999
                },
                enchantmentTier: "Tier 5"
            }
        });

        api.giveItem(playerId, "Black Wood Chestplate", 1, {
            customDisplayName: "NULL Chestplate",
            customAttributes: {
                enchantments: {
                    "Health": 9999999999,
                    "Health Regen": 9999999999
                },
                enchantmentTier: "Tier 5"
            }
        });

        api.giveItem(playerId, "Black Wood Gauntlets", 1, {
            customDisplayName: "NULL Gauntlets",
            customAttributes: {
                enchantments: {
                    "Health": 9999999999,
                    "Health Regen": 9999999999
                },
                enchantmentTier: "Tier 5"
            }
        });

        api.giveItem(playerId, "Black Wood Leggings", 1, {
            customDisplayName: "NULL Leggings",
            customAttributes: {
                enchantments: {
                    "Health": 9999999999,
                    "Health Regen": 9999999999
                },
                enchantmentTier: "Tier 5"
            }
        });

        api.giveItem(playerId, "Black Wood Boots", 1, {
            customDisplayName: "NULL Boots",
            customAttributes: {
                enchantments: {
                    "Health": 9999999999,
                    "Health Regen": 9999999999
                },
                enchantmentTier: "Tier 5"
            }
        });
        api.sendMessage(playerId, "🖤 NULL ARMOR + CLAW ACTIVATED!");
        api.giveItem(playerId, "Astral Dagger", 1, {
            customDisplayName: "NULL'S CLAW",
            customAttributes: {
                enchantments: {
                    "Horizontal Knockback": 9999999999,
                    "Knockback": 9999999999,
                    "World Killer": 99999,
                    "Vertical Knockback": 9999999999,
                    "Damage": 99999999
                },
                enchantmentTier: "Tier 5"
            }
        });
        return false;
    }
}
