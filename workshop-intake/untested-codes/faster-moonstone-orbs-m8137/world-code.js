/* ============================================================
   MOONSTONE ORB - 2.5X SPEED
   Independent World Code module
   ============================================================ */

var ctFastPearlQueue = [];

/* ============================================================
   THROWABLE USED
   Detect the original Moonstone Orb projectile.
   ============================================================ */

onPlayerUsedThrowable = (
    playerId,
    throwableName,
    thrownEntityId
) => {

    if (
        throwableName === "Moonstone Orb" &&
        thrownEntityId
    ) {
        ctFastPearlQueue.push({
            entityId: thrownEntityId,
            attempts: 0
        });
    }
};

/* ============================================================
   TICK
   Wait for the projectile velocity and multiply it by 2.5.
   ============================================================ */

tick = (dt) => {

    for (
        var pearlIndex = ctFastPearlQueue.length - 1;
        pearlIndex >= 0;
        pearlIndex--
    ) {

        var pearlTask = ctFastPearlQueue[pearlIndex];

        pearlTask.attempts++;

        try {

            var pearlVelocity = api.getVelocity(
                pearlTask.entityId
            );

            if (
                Array.isArray(pearlVelocity) &&
                pearlVelocity.length >= 3 &&
                (
                    Math.abs(pearlVelocity[0]) +
                    Math.abs(pearlVelocity[1]) +
                    Math.abs(pearlVelocity[2])
                ) > 0.001
            ) {

                api.setVelocity(
                    pearlTask.entityId,
                    pearlVelocity[0] * 2.5,
                    pearlVelocity[1] * 2.5,
                    pearlVelocity[2] * 2.5
                );

                ctFastPearlQueue.splice(
                    pearlIndex,
                    1
                );

            } else if (pearlTask.attempts >= 4) {

                ctFastPearlQueue.splice(
                    pearlIndex,
                    1
                );
            }

        } catch (error) {

            if (pearlTask.attempts >= 4) {
                ctFastPearlQueue.splice(
                    pearlIndex,
                    1
                );
            }
        }
    }
};
