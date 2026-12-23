// Replace "Black Wool" with whatever block you want to act as your conveyor belt
const BELT_BLOCK = "Black Wool";

// Speed and direction (X, Y, Z)
const SPEED_X = 0;
const SPEED_Y = 0;
const SPEED_Z = 6;

tick = () => {
    for (const playerId of api.getPlayerIds()) {
        const pos = api.getPosition(playerId);
        // Check the block directly beneath the player's feet
        const blockBelow = api.getBlock(
            Math.floor(pos[0]),
            Math.floor(pos[1]) - 1,
            Math.floor(pos[2])
        );

        if (blockBelow === BELT_BLOCK) {
            api.setVelocity(playerId, SPEED_X, SPEED_Y, SPEED_Z);
        }
    }
};
