const config = {
    MAX_TICK_NUM: 5,

    MAX_ROLL: 0.2,
    ROLL_INCREMENT: 0.05,
};

let rollInfo = {};

let pNum = 0;
let pId = null;

let tNum = 0;
function tick() {
    tNum = (tNum + 1) % config.MAX_TICK_NUM; if (tNum != 0 || api.isNearInterrupt()) { return; }
    if (!pNum) { pNum = 0; }

    pNum = ((pNum ?? 0) + 1) % api.getNumPlayers();
    pId = api.getPlayerIds()[pNum];

    if (!rollInfo[pId]) {
        rollInfo[pId] = { incr: config.ROLL_INCREMENT };
    }

    let roll = api.getClientOption(pId, "cameraRoll");
    if (!roll) { api.setClientOption(pId, "cameraRoll", 0); }

    roll += rollInfo[pId].incr;

    if (roll >= config.MAX_ROLL || roll <= -config.MAX_ROLL) {
        rollInfo[pId].incr = -rollInfo[pId].incr;
    }

    api.setClientOption(pId, "cameraRoll", roll);
}

function onPlayerJoin(myId) {
    api.setClientOption(myId, "fogChunkDistanceOverride", 0.1);
    api.setClientOption(myId, "fogColourOverride", "#000000");

    api.setClientOption(myId, "cameraTint", [0, 0, 0, 0.8]);

    api.setClientOption(myId, "cameraRollTransitionMs", 500);

    api.setClientOption(myId, "cameraRoll", 0);

    api.setClientOption(myId, "jumpAmount", 4);
    api.setClientOption(myId, "speedMultiplier", 0.8);

    mesh = api.attemptCreateMeshEntity("ParticleEmitter", {
        dir1: [-0.1, 0, -0.1],
        dir2: [0.1, 0, 0.1],

        emitRate: 50,
        texture: "soul_0",

        minLifeTime: 0.5,
        maxLifeTime: 0.5,

        minEmitPower: 2,
        maxEmitPower: 2,

        minSize: 0.3,
        maxSize: 0.3,

        manualEmitCount: 150,
        gravity: [0, 10, 0],

        colorGradients: [
            {
                timeFraction: 0,
                minColor: [0, 0, 0, 1],
                maxColor: [0, 0, 0, 0.5],
            },
        ],
        velocityGradients: [
            {
                timeFraction: 0,
                factor: 1,
                factor2: 1,
            },
        ],
        blendMode: 1,

        hideDist: 2,

        height: 1,
        width: 1,
        depth: 1,
    });

    api.addFollowingEntityToPlayer(myId, mesh, [0, 0, 0]);

    let [x, y, z] = thisPos;
    api.setPosition(mesh, [x, y, z]);
}

for (let e of api.getEntitiesInRect([-1000, -1000, -1000], [1000, 1000, 1000])) { let type = api.getEntityType(e); if (type == "Mesh") { api.deleteMeshEntity(e); } }
