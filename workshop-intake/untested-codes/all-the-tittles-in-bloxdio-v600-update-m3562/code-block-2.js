function onPlayerChat(playerId, msg) {
    const playerName = api.getEntityName(playerId);

    if (playerName === "PVP_MASTER23") {
        api.broadcastMessage([
            // YouTuber
            { str: "[", style: { color: "lightgray" } },
            { icon: "youtube", style: { color: "red" } },
            { str: " You", style: { color: "white" } },
            { str: "Tuber", style: { color: "red" } },
            { str: "] ", style: { color: "lightgray" } },

            // Discord
            { str: "[", style: { color: "lightgray" } },
            { icon: "discord", style: { color: "blue" } },
            { str: " Discord", style: { color: "blue" } },
            { str: "] ", style: { color: "lightgray" } },

            // TikTok
            { str: "[", style: { color: "lightgray" } },
            { icon: "tiktok", style: { color: "black" } },
            { str: " TikTok", style: { color: "black" } },
            { str: "] ", style: { color: "lightgray" } },

            // Dev-style badge
            { str: "[", style: { color: "lightgray" } },
            { icon: "hammer", style: { color: "gold" } },
            { str: " Dev", style: { color: "gold" } },
            { str: "] ", style: { color: "lightgray" } },

            // X
            { str: "[", style: { color: "lightgray" } },
            { icon: "x", style: { color: "blue" } },
            { str: " X", style: { color: "blue" } },
            { str: "] ", style: { color: "lightgray" } },

            // Superrank
            { str: "[", style: { color: "gold" } },
            { icon: "zap", style: { color: "gold" } },
            { str: " Superrank", style: { color: "gold" } },
            { str: "] ", style: { color: "gold" } },

            // Player name and message
            {
                str: playerName + ": ",
                style: {
                    color: "#C524FF",
                    fontWeight: "bold"
                }
            },
            {
                str: msg,
                style: { color: "red" }
            }
        ]);

        return false;
    }
}
