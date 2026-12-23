// Source: https://bloxdhub.com/workshop/free-hyper-rank-check-description-for-this-codes-perks-m7484/code
// Complete World Code captured verbatim; source page includes a copyright notice and Terms of Use, retained in the code below.
// code starts here

/*
======================================================
ℹ️ "Free Hyper Rank" is coded by @BloxdioCannoli on YT

Copyright © 2026 Bloxdio Cannoli.

Use of this code is subject to the Terms of Use:
1. Visit the @BloxdioCannoli YouTube channel.
2. Open the website linked in the channel bio.
3. Select "Terms of Use" on the navbar.

Please do not remove this credit.
======================================================
*/

function onPlayerJoin(myId) {
    api.setTargetedPlayerSettingForEveryone(myId, "lobbyLeaderboardTags", [
        [
            { icon: "bolt", style: { color: "#4f94f1" } },
        ],
    ]);

    api.setTargetedPlayerSettingForEveryone(myId, "nameTagInfo", {
        content: [
            {
                icon: "zap",
                mainRGB: "#4f94f1",
                chatTag: [{
                    str: "HYPER"
                }],
                nameTag: {
                    iconShadowRGB: "#222a9f"
                },
            },
            { str: api.getEntityName(myId) }
        ],
    });
}

function onPlayerChat(myId, txt) {
    return [
        [
            { str: "[", style: { color: "#4f94f1" } },
            { icon: "bolt", style: { color: "#4f94f1" } },
            { str: " HYPER", style: { color: "#4f94f1" } },
            { str: "]", style: { color: "#4f94f1" } },
        ],
    ];
}
// code ends here
