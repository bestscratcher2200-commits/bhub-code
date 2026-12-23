const MEGA_REWARDS = [
    "Diamond",
    "Gold Bar",
    "Iron Bar",
    "Emerald",
    "Bread",
    "Apple",
    "Moonstone"
];

const OP_REWARDS = [
    "Diamond",
    "Gold Bar",
    "Emerald",
    "Moonstone",
    "Diamond Block"
];

const SPAWNER_REWARDS = [
    "Diamond",
    "Gold Bar",
    "Iron Bar",
    "Bread",
    "Apple"
];

function luckyReward(playerId, rewards, amount) {
    for (let i = 0; i < amount; i++) {
        const item = rewards[
            Math.floor(Math.random() * rewards.length)
        ];
        api.giveItem(playerId, item, 1);
    }
}

onPlayerChangeBlock = (
    playerId, x, y, z,
    fromBlock, toBlock
) => {
    if (toBlock !== "Air") return;

    if (fromBlock === "Block of Gold") {
        luckyReward(playerId, MEGA_REWARDS, 100);
        return "preventDrop";
    }

    if (fromBlock === "Block of Diamond") {
        luckyReward(playerId, OP_REWARDS, 1);
        return "preventDrop";
    }

    if (fromBlock === "Block of Emerald") {
        luckyReward(playerId, SPAWNER_REWARDS, 1);
        api.setBlock(x, y, z, "Block of Emerald");
        return "preventDrop";
    }
};
