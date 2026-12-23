/*

  Realistic Tree System
  Made by Fyregoose.
  If you use or redistribute this code, please give credit
  to Fyregoose as the original creator.
 */

const LUMBER_ENABLED = true;

const LUMBER_LOG_PATTERN = /Log$/;

const LUMBER_LEAF_PATTERN = /Leaves|Leaf/;

const LUMBER_MIN_LOGS_ABOVE = 1;

const LUMBER_MIN_LEAVES = 4;

const LUMBER_MAX_BLOCKS = 400;

const LUMBER_MAX_TREES = 10;

const LUMBER_MAX_MESHES = 105;

const LUMBER_MAX_VERTICAL = 10;

const LUMBER_TREE_RADIUS = 2;

const LUMBER_WIDE_TREE_RADIUS = 3;

const LUMBER_FALL_TIME = 1.8;

const LUMBER_DROP_GRAVITY = 28;

const LUMBER_LINGER_TIME = 10;

const LUMBER_DAMAGE = 40;
const LUMBER_HIT_PADDING = 0.15;

const LUMBER_DROP_LOGS = true;

const LUMBER_LEAF_DROPS = [];

const LUMBER_PARTICLES = true;

const LUMBER_IMPACT_DUST = 14;
const LUMBER_VANISH_PUFFS = 4;
const LUMBER_LEAF_BURST_EVERY = 4;

const LUMBER_DUST_COLOR = [190, 170, 140];
const LUMBER_LEAF_BURST_COLOR = [80, 160, 70];

const LUMBER_TIP_SIGN = -1;

const LUMBER_MESH_Y_NUDGE = 0;

const lumberTrees = [];

const lumberDirs = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

let lumberBusy = false;

function lumberRootName(name) {
  if (!name || typeof name !== "string") {
    return "";
  }

  return name.split("|")[0];
}

function lumberLeafDropName(name) {
  const root = lumberRootName(name);

  if (root === "Fruity Maple Leaves") return "Apple";
  if (root === "Fruity Plum Leaves") return "Plum";
  if (root === "Fruity Palm Leaves") return "Coconut";
  if (root === "Fruity Pear Leaves") return "Pear";
  if (root === "Fruity Cherry Leaves") return "Cherry";
  if (root === "Fruity Mango Leaves") return "Mango";
  if (root === "Pine Cone Leaves") return "Fallen Pine Cone";
  return root;
}

function lumberIsLog(name) {
  const root = lumberRootName(name);
  return LUMBER_LOG_PATTERN.test(root);
}

function lumberIsLeaf(name) {
  const root = lumberRootName(name);
  return LUMBER_LEAF_PATTERN.test(root);
}

function lumberBlockAt(x, y, z) {
  return api.getBlock(x, y, z);
}

function lumberKey(x, y, z) {
  return x + "," + y + "," + z;
}

function lumberLog(msg) {
  try {
    api.log(msg);
  } catch (e) {}
}

function lumberIsGround(name) {
  if (!name || name === "Air") {
    return false;
  }

  const root = lumberRootName(name);

  if (
    root === "Dirt" ||
    root === "Messy Dirt" ||
    root === "Rocky Dirt" ||
    root === "Grass Block" ||
    root === "Pine Grass Block" ||
    root === "Jungle Grass Block" ||
    root === "Dry Grass Block" ||
    root === "Overgrown Grass Block" ||
    root === "Overgrown Pine Grass Block" ||
    root === "Overgrown Jungle Grass Block"
  ) {
    return true;
  }

  if (
    root === "Sand" ||
    root === "Red Sand" ||
    root === "Gravel" ||
    root === "Clay"
  ) {
    return true;
  }

  if (
    root === "Stone" ||
    root === "Messy Stone" ||
    root === "Smooth Stone" ||
    root === "Diorite" ||
    root === "Smooth Diorite" ||
    root === "Andesite" ||
    root === "Smooth Andesite" ||
    root === "Granite" ||
    root === "Smooth Granite" ||
    root === "Mossy Messy Stone" ||
    root === "Snowy Messy Stone" ||
    root === "Snowy Stone" ||
    root === "Carved Messy Stone"
  ) {
    return true;
  }

  if (
    root === "Sandstone" ||
    root === "Smooth Sandstone" ||
    root === "Red Sandstone" ||
    root === "Smooth Red Sandstone"
  ) {
    return true;
  }

  if (
    root === "Snow" ||
    root === "Packed Snow" ||
    root === "Ice"
  ) {
    return true;
  }

  if (
    root === "Bedrock" ||
    root === "Obsidian"
  ) {
    return true;
  }

  return false;
}

function lumberStandsOnGround(x, y, z) {
  let by = y - 1;

  while (
    lumberIsLog(
      lumberBlockAt(x, by, z)
    ) &&
    y - by < LUMBER_MAX_VERTICAL
  ) {
    by--;
  }

  return lumberIsGround(
    lumberBlockAt(x, by, z)
  );
}

function lumberCollect(cx, cy, cz, cutName) {
  const seenLogs = {};
  const logQueue = [];
  const logs = [];

  const cutRoot = lumberRootName(cutName);

  const treeRadius =
    /Jungle|Palm/i.test(cutRoot)
      ? LUMBER_WIDE_TREE_RADIUS
      : LUMBER_TREE_RADIUS;

  function lumberInsideTree(x, z) {
    return (
      Math.abs(x - cx) <= treeRadius &&
      Math.abs(z - cz) <= treeRadius
    );
  }

  const around = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ];

  const cutKey = lumberKey(cx, cy, cz);

  seenLogs[cutKey] = true;

  logQueue.push([
    cx,
    cy,
    cz,
    cutName,
  ]);

  let y = cy + 1;

  while (
    lumberIsLog(lumberBlockAt(cx, y, cz)) &&
    y - cy <= LUMBER_MAX_VERTICAL
  ) {
    const name = lumberBlockAt(cx, y, cz);
    const key = lumberKey(cx, y, cz);

    if (!seenLogs[key]) {
      seenLogs[key] = true;

      logQueue.push([
        cx,
        y,
        cz,
        name,
      ]);
    }

    y++;
  }

  if (
    logQueue.length <
    LUMBER_MIN_LOGS_ABOVE + 1
  ) {
    return null;
  }

  let head = 0;

  while (
    head < logQueue.length &&
    logs.length < LUMBER_MAX_BLOCKS
  ) {
    const cell = logQueue[head++];

    const x = cell[0];
    const y2 = cell[1];
    const z = cell[2];

    if (
      y2 < cy ||
      y2 - cy > LUMBER_MAX_VERTICAL
    ) {
      continue;
    }

    logs.push(cell);

    for (const step of around) {
      const nx = x + step[0];
      const ny = y2 + step[1];
      const nz = z + step[2];

      if (
        ny < cy ||
        ny - cy > LUMBER_MAX_VERTICAL ||
        !lumberInsideTree(nx, nz)
      ) {
        continue;
      }

      const key = lumberKey(nx, ny, nz);

      if (seenLogs[key]) {
        continue;
      }

      const name = lumberBlockAt(nx, ny, nz);

      if (!lumberIsLog(name)) {
        continue;
      }

      seenLogs[key] = true;

      logQueue.push([
        nx,
        ny,
        nz,
        name,
      ]);
    }
  }

  if (
    logs.length <
    LUMBER_MIN_LOGS_ABOVE + 1
  ) {
    return null;
  }

  const logSet = {};

  for (const log of logs) {
    logSet[
      lumberKey(
        log[0],
        log[1],
        log[2]
      )
    ] = true;
  }

  const leafQueue = [];
  const seenLeaves = {};
  const leaves = [];

  for (const log of logs) {
    const x = log[0];
    const y2 = log[1];
    const z = log[2];

    for (const step of around) {
      const nx = x + step[0];
      const ny = y2 + step[1];
      const nz = z + step[2];

      if (
        ny <= cy ||
        ny - cy > LUMBER_MAX_VERTICAL ||
        !lumberInsideTree(nx, nz)
      ) {
        continue;
      }

      const key = lumberKey(nx, ny, nz);

      if (
        seenLeaves[key] ||
        logSet[key]
      ) {
        continue;
      }

      const name = lumberBlockAt(nx, ny, nz);

      if (!lumberIsLeaf(name)) {
        continue;
      }

      seenLeaves[key] = true;

      leafQueue.push([
        nx,
        ny,
        nz,
        name,
      ]);
    }
  }

  head = 0;

  while (
    head < leafQueue.length &&
    logs.length + leaves.length < LUMBER_MAX_BLOCKS
  ) {
    const cell = leafQueue[head++];

    leaves.push(cell);

    const x = cell[0];
    const y2 = cell[1];
    const z = cell[2];

    for (const step of around) {
      const nx = x + step[0];
      const ny = y2 + step[1];
      const nz = z + step[2];

      if (
        ny <= cy ||
        ny - cy > LUMBER_MAX_VERTICAL ||
        !lumberInsideTree(nx, nz)
      ) {
        continue;
      }

      const key = lumberKey(nx, ny, nz);

      if (
        seenLeaves[key] ||
        logSet[key]
      ) {
        continue;
      }

      const name = lumberBlockAt(nx, ny, nz);

      if (!lumberIsLeaf(name)) {
        continue;
      }

      seenLeaves[key] = true;

      leafQueue.push([
        nx,
        ny,
        nz,
        name,
      ]);
    }
  }

  if (
    leaves.length < LUMBER_MIN_LEAVES
  ) {
    return null;
  }

  const set = {};

  for (const log of logs) {
    set[
      lumberKey(
        log[0],
        log[1],
        log[2]
      )
    ] = true;
  }

  for (const leaf of leaves) {
    set[
      lumberKey(
        leaf[0],
        leaf[1],
        leaf[2]
      )
    ] = true;
  }

  return {
    logs: logs,
    leaves: leaves,
    set: set,
  };
}

function lumberIsHidden(
  cell,
  set
) {
  const around = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ];

  for (const step of around) {
    const nx = cell[0] + step[0];
    const ny = cell[1] + step[1];
    const nz = cell[2] + step[2];

    if (
      set[
        lumberKey(
          nx,
          ny,
          nz
        )
      ]
    ) {
      continue;
    }

    const name = lumberBlockAt(nx, ny, nz);

    if (
      name &&
      name !== "Air" &&
      name !== "Water" &&
      name !== "Lava" &&
      !lumberIsLeaf(name)
    ) {
      continue;
    }

    return false;
  }

  return true;
}

function lumberMakeCell(
  tree,
  cell,
  isLog
) {
  const rx =
    cell[0] +
    0.5 -
    tree.bx;

  const rz =
    cell[2] +
    0.5 -
    tree.bz;

  const a =
    rx * tree.dx +
    rz * tree.dz;

  return {
    name: cell[3],

    isLog: isLog,

    a: a,

    h:
      cell[1] +
      0.5 -
      tree.hingeY,

    latX:
      rx -
      a * tree.dx,

    latZ:
      rz -
      a * tree.dz,

    hidden: false,

    id: null,

    pos: [0, 0, 0],
  };
}

function lumberPlace(
  tree,
  cell,
  angle
) {
  const s = Math.sin(angle);
  const c = Math.cos(angle);

  const along =
    cell.a * c +
    cell.h * s;

  const up =
    -cell.a * s +
    cell.h * c;

  return [
    tree.bx +
      tree.dx * along +
      cell.latX,

    tree.hingeY +
      up +
      tree.yOffset +
      LUMBER_MESH_Y_NUDGE,

    tree.bz +
      tree.dz * along +
      cell.latZ,
  ];
}

function lumberRotate(
  tree,
  angle
) {
  return [
    angle *
      tree.dz *
      LUMBER_TIP_SIGN,

    0,

    -angle *
      tree.dx *
      LUMBER_TIP_SIGN,
  ];
}

function lumberBuild(
  tree,
  found
) {
  const cells = [];

  for (const log of found.logs) {
    cells.push(
      lumberMakeCell(
        tree,
        log,
        true
      )
    );
  }

  for (const leaf of found.leaves) {
    cells.push(
      lumberMakeCell(
        tree,
        leaf,
        false
      )
    );
  }

  const all =
    found.logs.concat(
      found.leaves
    );

  for (let i = 0; i < cells.length; i++) {
    cells[i].hidden =
      lumberIsHidden(
        all[i],
        found.set
      );
  }

  const visibleLogs =
    cells.filter(
      function (c) {
        return (
          !c.hidden &&
          c.isLog
        );
      }
    );

  const visibleLeaves =
    cells.filter(
      function (c) {
        return (
          !c.hidden &&
          !c.isLog
        );
      }
    );

  const room =
    LUMBER_MAX_MESHES -
    visibleLogs.length;

  if (
    visibleLeaves.length >
    room
  ) {
    const ratio =
      Math.max(
        0,
        room
      ) /
      visibleLeaves.length;

    let acc = 0;

    for (const leaf of visibleLeaves) {
      const before = Math.floor(acc);

      acc += ratio;

      if (
        Math.floor(acc) === before
      ) {
        leaf.hidden = true;
      }
    }
  }

  const meshed = [];

  for (const cell of cells) {
    if (cell.hidden) {
      continue;
    }

    let id = null;

    try {
      id =
        api.attemptCreateMeshEntity(
          "BloxdBlock",
          {
            blockName: cell.name,

            size: 1,

            meshOffset: [
              0,
              0,
              0,
            ],

            autoRotate: false,
          }
        );
    } catch (e) {
      id = null;
    }

    if (
      id === null ||
      id === undefined
    ) {
      for (const made of meshed) {
        try {
          api.deleteMeshEntity(
            made.id
          );
        } catch (e) {}
      }

      lumberLog(
        "Lumberjack: mesh entity limit reached; tree left standing."
      );

      return null;
    }

    cell.id = id;

    cell.pos =
      lumberPlace(
        tree,
        cell,
        0
      );

    try {
      api.setPosition(
        id,
        cell.pos[0],
        cell.pos[1],
        cell.pos[2]
      );

      api.setEntityRotation(
        id,
        0,
        0,
        0
      );
    } catch (e) {}

    meshed.push(cell);
  }

  return {
    cells: cells,
    meshed: meshed,
  };
}

function lumberDust(
  x,
  y,
  z,
  spreadX,
  spreadZ,
  count,
  color,
  power
) {
  if (!LUMBER_PARTICLES) {
    return;
  }

  try {
    api.playParticleEffect({
      dir1: [
        -0.6,
        0.4,
        -0.6,
      ],

      dir2: [
        0.6,
        1.2,
        0.6,
      ],

      pos1: [
        x - spreadX,
        y,
        z - spreadZ,
      ],

      pos2: [
        x + spreadX,
        y + 0.3,
        z + spreadZ,
      ],

      texture: "square_particle",

      minLifeTime: 0.6,
      maxLifeTime: 1.4,

      minEmitPower: power * 0.6,
      maxEmitPower: power * 1.2,

      minSize: 0.15,
      maxSize: 0.45,

      manualEmitCount: count,

      gravity: [
        0,
        -4,
        0,
      ],

      colorGradients: [
        {
          timeFraction: 0,

          minColor: [
            color[0],
            color[1],
            color[2],
            0.9,
          ],

          maxColor: [
            255,
            255,
            255,
            1,
          ],
        },

        {
          timeFraction: 1,

          minColor: [
            color[0],
            color[1],
            color[2],
            0,
          ],

          maxColor: [
            255,
            255,
            255,
            0,
          ],
        },
      ],

      velocityGradients: [
        {
          timeFraction: 0,
          factor: 1,
          factor2: 1,
        },

        {
          timeFraction: 1,
          factor: 0.2,
          factor2: 0.4,
        },
      ],

      blendMode: 1,
    });
  } catch (e) {}
}

function lumberStartFall(
  playerId,
  cx,
  cy,
  cz,
  found
) {
  const dir =
    lumberDirs[
      Math.floor(
        Math.random() *
        lumberDirs.length
      )
    ];

  const tree = {
    playerId: playerId,
    cx: cx,
    cz: cz,

    dx: dir[0],
    dz: dir[1],

    bx:
      cx +
      0.5 -
      0.5 * dir[0],

    bz:
      cz +
      0.5 -
      0.5 * dir[1],

    hingeY: cy + 1,

    yOffset: 0,

    phase: "fall",

    startedAt: api.now(),

    angle: 0,

    cells: null,

    meshed: null,

    hit: {},

    dropVel: 0,

    dropLeft: 0,

    vanishAt: 0,

    lastRotationAt: 0,
  };

  const built =
    lumberBuild(
      tree,
      found
    );

  if (!built) {
    return false;
  }

  tree.cells = built.cells;
  tree.meshed = built.meshed;

  lumberBusy = true;

  try {
    for (const log of found.logs) {
      api.setBlock(
        log[0],
        log[1],
        log[2],
        "Air"
      );
    }

    for (const leaf of found.leaves) {
      api.setBlock(
        leaf[0],
        leaf[1],
        leaf[2],
        "Air"
      );
    }
  } catch (e) {}

  lumberBusy = false;

  lumberTrees.push(tree);

  return true;
}

function lumberUpdatePieces(
  tree,
  angle,
  forceRotation
) {
  const rot =
    lumberRotate(
      tree,
      angle
    );

  const now = api.now();

  const updateRotation =
    forceRotation ||
    now - tree.lastRotationAt >= 50;

  for (const cell of tree.meshed) {
    const p =
      lumberPlace(
        tree,
        cell,
        angle
      );

    cell.pos = p;

    try {
      api.setPosition(
        cell.id,
        p[0],
        p[1],
        p[2]
      );

      if (updateRotation) {
        api.setEntityRotation(
          cell.id,
          rot[0],
          rot[1],
          rot[2]
        );
      }
    } catch (e) {}
  }

  if (updateRotation) {
    tree.lastRotationAt = now;
  }
}

function lumberHitPlayers(tree) {
  if (LUMBER_DAMAGE <= 0) {
    return;
  }

  let ids = [];

  try {
    ids = api.getPlayerIds();
  } catch (e) {
    return;
  }

  const pad = LUMBER_HIT_PADDING;

  for (const id of ids) {
    if (tree.hit[id]) {
      continue;
    }

    let pp = null;

    try {
      pp = api.getPosition(id);
    } catch (e) {
      pp = null;
    }

    if (!pp) {
      continue;
    }

    const py = pp[1] + 0.9;

    for (const cell of tree.meshed) {
      if (
        Math.abs(
          pp[0] - cell.pos[0]
        ) <
        0.71 + 0.3 + pad &&

        Math.abs(
          py - cell.pos[1]
        ) <
        0.71 + 0.9 + pad &&

        Math.abs(
          pp[2] - cell.pos[2]
        ) <
        0.71 + 0.3 + pad
      ) {
        tree.hit[id] = true;

        try {
          api.applyHealthChange(
            id,
            -LUMBER_DAMAGE
          );
        } catch (e) {}

        break;
      }
    }
  }
}

function lumberLand(tree) {
  tree.phase = "lying";

  tree.vanishAt =
    api.now() +
    LUMBER_LINGER_TIME * 1000;

  let leafCount = 0;
  const drops = {};

  for (const cell of tree.cells) {
    const p =
      lumberPlace(
        tree,
        cell,
        tree.angle
      );

    if (cell.isLog) {
      const groundY =
        Math.floor(
          p[1] - 0.45
        );

      lumberDust(
        p[0],
        groundY + 1,
        p[2],
        0.8,
        0.8,
        LUMBER_IMPACT_DUST,
        LUMBER_DUST_COLOR,
        2.2
      );

      if (LUMBER_DROP_LOGS) {
        const itemName = lumberRootName(cell.name);
        drops[itemName] = (drops[itemName] || 0) + 1;
      }
    } else {
      leafCount++;

      if (
        !cell.hidden &&
        leafCount % LUMBER_LEAF_BURST_EVERY === 0
      ) {
        lumberDust(
          p[0],
          p[1],
          p[2],
          0.5,
          0.5,
          4,
          LUMBER_LEAF_BURST_COLOR,
          1.5
        );
      }

      const itemName = lumberLeafDropName(cell.name);

      if (itemName) {
        drops[itemName] = (drops[itemName] || 0) + 1;
      }

      for (const drop of LUMBER_LEAF_DROPS) {
        if (Math.random() < drop.chance) {
          drops[drop.item] = (drops[drop.item] || 0) + 1;
        }
      }
    }
  }

  let dropPos = null;

  try {
    const facing = api.getPlayerFacingInfo(tree.playerId);

    if (facing && facing.camPos && facing.dir) {
      dropPos = [
        facing.camPos[0] + facing.dir[0] * 2,
        facing.camPos[1] + facing.dir[1] * 2,
        facing.camPos[2] + facing.dir[2] * 2,
      ];
    }
  } catch (e) {}

  if (!dropPos) {
    try {
      const pos = api.getPosition(tree.playerId);

      if (pos) {
        dropPos = [
          pos[0],
          pos[1] + 1,
          pos[2] + 1.5,
        ];
      }
    } catch (e) {}
  }

  if (!dropPos) {
    dropPos = [
      tree.bx,
      tree.hingeY,
      tree.bz,
    ];
  }

  for (const itemName in drops) {
    try {
      api.createItemDrop(
        dropPos[0],
        dropPos[1],
        dropPos[2],
        itemName,
        drops[itemName],
        true
      );
    } catch (e) {}
  }
}

function lumberRemove(tree) {
  let leafCount = 0;

  for (const cell of tree.meshed) {
    const p = cell.pos;

    if (cell.isLog) {
      lumberDust(
        p[0],
        p[1],
        p[2],
        0.5,
        0.5,
        LUMBER_VANISH_PUFFS,
        LUMBER_DUST_COLOR,
        1.2
      );
    } else {
      leafCount++;

      if (
        leafCount % LUMBER_LEAF_BURST_EVERY === 0
      ) {
        lumberDust(
          p[0],
          p[1],
          p[2],
          0.5,
          0.5,
          LUMBER_VANISH_PUFFS,
          LUMBER_LEAF_BURST_COLOR,
          1.2
        );
      }
    }

    try {
      api.deleteMeshEntity(cell.id);
    } catch (e) {}
  }

  tree.meshed = [];
  tree.cells = [];
}

function lumberDropDistance(tree) {
  let best = 64;

  for (const cell of tree.cells) {
    if (!cell.isLog) {
      continue;
    }

    const p =
      lumberPlace(
        tree,
        cell,
        tree.angle
      );

    const bottom = p[1] - 0.5;

    let y =
      Math.floor(
        bottom - 0.001
      );

    let steps = 0;

    while (steps < 64) {
      const below =
        lumberBlockAt(
          Math.floor(p[0]),
          y,
          Math.floor(p[2])
        );

      if (lumberIsGround(below)) {
        break;
      }

      y--;
      steps++;
    }

    if (steps >= 64) {
      continue;
    }

    const gap =
      bottom - (y + 1);

    if (gap < best) {
      best = gap;
    }
  }

  return Math.max(0, best);
}

function lumberTick(ms) {
  const now = api.now();

  for (
    let i = lumberTrees.length - 1;
    i >= 0;
    i--
  ) {
    const tree = lumberTrees[i];

    if (tree.phase === "fall") {
      const t =
        Math.min(
          1,

          (
            now - tree.startedAt
          ) /
          (
            LUMBER_FALL_TIME * 1000
          )
        );

      const angle =
        (Math.PI / 2) *
        t *
        t;

      tree.angle = angle;

      lumberUpdatePieces(
        tree,
        angle,
        t >= 1
      );

      lumberHitPlayers(tree);

      if (t >= 1) {
        tree.angle = Math.PI / 2;

        lumberUpdatePieces(
          tree,
          Math.PI / 2,
          true
        );

        tree.dropLeft =
          lumberDropDistance(tree);

        tree.dropVel = 0;

        tree.phase = "settle";
      }
    }

    if (tree.phase === "settle") {
      if (tree.dropLeft > 0.01) {
        const dt =
          (
            ms > 0
              ? ms
              : 50
          ) / 1000;

        tree.dropVel +=
          LUMBER_DROP_GRAVITY * dt;

        const step =
          Math.min(
            tree.dropLeft,
            tree.dropVel * dt
          );

        tree.dropLeft -= step;

        tree.yOffset -= step;

        tree.angle = Math.PI / 2;

        lumberUpdatePieces(
          tree,
          tree.angle,
          false
        );

        lumberHitPlayers(tree);
      } else {
        tree.angle = Math.PI / 2;

        lumberUpdatePieces(
          tree,
          tree.angle,
          true
        );

        lumberLand(tree);
      }
    }

    else if (
      tree.phase === "lying" &&
      now >= tree.vanishAt
    ) {
      lumberRemove(tree);

      lumberTrees.splice(
        i,
        1
      );
    }
  }
}

function lumberOnChange(
  playerId,
  x,
  y,
  z,
  fromBlock,
  toBlock
) {
  if (
    !LUMBER_ENABLED ||
    lumberBusy
  ) {
    return;
  }

  if (
    toBlock !== "Air" ||
    !lumberIsLog(fromBlock)
  ) {
    return;
  }

  if (
    lumberTrees.length >= LUMBER_MAX_TREES
  ) {
    return;
  }

  if (
    !lumberStandsOnGround(
      x,
      y,
      z
    )
  ) {
    return;
  }

  const found = lumberCollect(
    x,
    y,
    z,
    fromBlock
  );

  if (!found) {
    return;
  }

  lumberStartFall(
    playerId,
    x,
    y,
    z,
    found
  );
}

const lumberPrevTick =
  typeof tick === "function"
    ? tick
    : null;

tick = function(ms) {
  if (lumberPrevTick) {
    lumberPrevTick(ms);
  }

  lumberTick(ms);
};

const lumberPrevChange =
  typeof onPlayerChangeBlock === "function"
    ? onPlayerChangeBlock
    : null;

onPlayerChangeBlock = function(
  playerId,
  x,
  y,
  z,
  fromBlock,
  toBlock
) {
  let result;

  if (lumberPrevChange) {
    result =
      lumberPrevChange.apply(
        null,
        arguments
      );
  }

  if (result === "preventChange") {
    return result;
  }

  lumberOnChange(
    playerId,
    x,
    y,
    z,
    fromBlock,
    toBlock
  );

  return result;
};
