const losers = {};
const lastPositions = {};

const STEP = 0.4;
const CYCLE = STEP * 4;

// ARMS
const RIGHT_ARM_X = 150;
const RIGHT_ARM_Z = -30;

const LEFT_ARM_X = 50;
const LEFT_ARM_Z = 40;

// FOOTWORK
const FOOT_ANGLE = 45;

// BODY
const BODY_LEAN = 7;
const BODY_SHIFT = 0.06;

// Movement detection
const MOVE_THRESHOLD = 0.08;

function setTag(id, text) {
    api.setTargetedPlayerSettingForEveryone(
        id,
        "nameTagInfo",
        text ? { subtitle: [{ str: text }] } : {},
        true
    );
}

function bone(...keys) {
    const rotation = {};

    for (const [time, x, y, z] of keys) {
        rotation[time] = {
            post: [x, y, z],
            lerp_mode: "catmullrom"
        };
    }

    return { rotation };
}

function bodyBone(...keys) {
    const rotation = {};
    const position = {};

    for (const [time, x, y, z, px] of keys) {
        rotation[time] = {
            post: [x, y, z],
            lerp_mode: "catmullrom"
        };

        position[time] = {
            post: [px, 0, 0],
            lerp_mode: "catmullrom"
        };
    }

    return { rotation, position };
}

function stopL(id) {
    delete losers[id];
    delete lastPositions[id];

    api.animateEntity(id, null);
    setTag(id, null);
}

function playL(id) {
    const pos = api.getPosition(id);
    lastPositions[id] = pos ? [...pos] : null;

    api.animateEntity(id, {
        animation_length: CYCLE,
        loop: true,

        bones: {
            ArmRightMesh: bone(
                [0, RIGHT_ARM_X, 0, RIGHT_ARM_Z],
                [CYCLE, RIGHT_ARM_X, 0, RIGHT_ARM_Z]
            ),

            ArmLeftMesh: bone(
                [0, LEFT_ARM_X, 0, LEFT_ARM_Z],
                [CYCLE, LEFT_ARM_X, 0, LEFT_ARM_Z]
            ),

            LegRightMesh: bone(
                [0, 0, 0, -FOOT_ANGLE],
                [STEP, 0, 0, 0],
                [STEP * 2, 0, 0, -FOOT_ANGLE],
                [STEP * 3, 0, 0, 0],
                [CYCLE, 0, 0, -FOOT_ANGLE]
            ),

            LegLeftMesh: bone(
                [0, 0, 0, 0],
                [STEP, 0, 0, FOOT_ANGLE],
                [STEP * 2, 0, 0, 0],
                [STEP * 3, 0, 0, FOOT_ANGLE],
                [CYCLE, 0, 0, 0]
            ),

            TorsoNode: bodyBone(
                [0, 0, 0, -BODY_LEAN, -BODY_SHIFT],
                [STEP, 0, 0, BODY_LEAN, BODY_SHIFT],
                [STEP * 2, 0, 0, -BODY_LEAN, -BODY_SHIFT],
                [STEP * 3, 0, 0, BODY_LEAN, BODY_SHIFT],
                [CYCLE, 0, 0, -BODY_LEAN, -BODY_SHIFT]
            )
        }
    }, 0, 1);
}

onPlayerChat = (id, msg) => {
    const cmd = msg.trim().toLowerCase();

    if (cmd === "!l") {
        if (id in losers) return false;

        losers[id] = true;
        playL(id);
        setTag(id, "TAKE THE L");

        return false;
    }

    if (cmd === "!stop") {
        if (id in losers) stopL(id);
        return false;
    }
};

tick = () => {
    for (const id in losers) {
        const pos = api.getPosition(id);
        const last = lastPositions[id];

        if (pos && last) {
            const dx = pos[0] - last[0];
            const dz = pos[2] - last[2];

            if (Math.sqrt(dx * dx + dz * dz) > MOVE_THRESHOLD) {
                stopL(id);
                continue;
            }
        }

        if (pos) {
            lastPositions[id] = [...pos];
        }
    }
};

onPlayerLeave = (id) => {
    delete losers[id];
    delete lastPositions[id];
};
