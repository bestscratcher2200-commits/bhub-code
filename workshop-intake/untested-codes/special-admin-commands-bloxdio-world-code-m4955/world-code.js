const SPECIAL_ADMIN = "Your Username Here";

function isSpecialAdmin(playerId) {
    return api.getEntityName(playerId) === SPECIAL_ADMIN;
}

function onPlayerChat(playerId, message) {
    if (!isSpecialAdmin(playerId)) return;

    const args = message.trim().split(/\s+/);
    const command = args[0].toLowerCase();

    if (command === "!tp") {
        if (!args[1]) {
            api.sendMessage(playerId, "Usage: !tp <player>");
            return;
        }

        const targetId = api.getPlayerId(args[1]);

        if (targetId == null) {
            api.sendMessage(playerId, "Player not found.");
            return;
        }

        api.setPosition(playerId, api.getPosition(targetId));
        api.sendMessage(playerId, "Teleported to " + args[1] + ".");
        return;
    }

    if (command === "!tphere") {
        if (!args[1]) {
            api.sendMessage(playerId, "Usage: !tphere <player>");
            return;
        }

        const targetId = api.getPlayerId(args[1]);

        if (targetId == null) {
            api.sendMessage(playerId, "Player not found.");
            return;
        }

        api.setPosition(targetId, api.getPosition(playerId));
        api.sendMessage(playerId, "Teleported " + args[1] + " to you.");
        return;
    }

    if (command === "!kill") {
        if (!args[1]) {
            api.sendMessage(playerId, "Usage: !kill <player>");
            return;
        }

        const targetId = api.getPlayerId(args[1]);

        if (targetId == null) {
            api.sendMessage(playerId, "Player not found.");
            return;
        }

        api.setHealth(targetId, 0);
        api.sendMessage(playerId, "Killed " + args[1] + ".");
        return;
    }

    if (command === "!freeze") {
        if (!args[1]) {
            api.sendMessage(playerId, "Usage: !freeze <player>");
            return;
        }

        const targetId = api.getPlayerId(args[1]);

        if (targetId == null) {
            api.sendMessage(playerId, "Player not found.");
            return;
        }

        if (typeof frozenPlayers === "undefined") {
            var frozenPlayers = {};
        }

        if (frozenPlayers[targetId]) {
            delete frozenPlayers[targetId];
            api.sendMessage(playerId, "Unfroze " + args[1] + ".");
        } else {
            frozenPlayers[targetId] = true;
            api.sendMessage(playerId, "Froze " + args[1] + ".");
        }

        return;
    }

    if (command === "!kick") {
        if (!args[1]) {
            api.sendMessage(playerId, "Usage: !kick <player> [reason]");
            return;
        }

        const targetId = api.getPlayerId(args[1]);

        if (targetId == null) {
            api.sendMessage(playerId, "Player not found.");
            return;
        }

        const reason =
            args.slice(2).join(" ") || "Kicked by an administrator";

        api.kickPlayer(targetId, reason);
        return;
    }

    if (command === "!ban") {
        if (!args[1]) {
            api.sendMessage(playerId, "Usage: !ban <player> [reason]");
            return;
        }

        const targetId = api.getPlayerId(args[1]);

        if (targetId == null) {
            api.sendMessage(playerId, "Player is not online.");
            return;
        }

        const reason =
            args.slice(2).join(" ") || "Banned by an administrator";

        api.banPlayer(targetId, reason);
        return;
    }

    if (command === "!kickall") {
        const players = api.getPlayerIds();

        for (const id of players) {
            if (id !== playerId) {
                api.kickPlayer(id, "Kicked by an administrator");
            }
        }

        api.sendMessage(playerId, "Everyone else has been kicked.");
        return;
    }

    if (command === "!inven") {
        if (!args[1]) {
            api.sendMessage(playerId, "Usage: !inven <player>");
            return;
        }

        const targetId = api.getPlayerId(args[1]);

        if (targetId == null) {
            api.sendMessage(playerId, "Player not found.");
            return;
        }

        let inventory = [];

        for (let slot = 0; slot < 46; slot++) {
            const item = api.getItemSlot(targetId, slot);

            if (item) {
                inventory.push(
                    "Slot " +
                    slot +
                    ": " +
                    (item.name || "Unknown") +
                    " x" +
                    (item.amount || 1)
                );
            }
        }

        if (inventory.length === 0) {
            api.sendMessage(playerId, args[1] + "'s inventory is empty.");
            return;
        }

        api.sendMessage(playerId, "Inventory of " + args[1] + ":");

        for (const item of inventory) {
            api.sendMessage(playerId, item);
        }

        return;
    }
}

function tick() {
    if (typeof frozenPlayers === "undefined") return;

    for (const id in frozenPlayers) {
        if (!frozenPlayers[id]) continue;

        try {
            const pos = api.getPosition(id);

            if (pos) {
                api.setPosition(id, pos);
            }
        } catch (e) {}
    }
}
