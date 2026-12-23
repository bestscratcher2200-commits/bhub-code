const RADIUS = 3;
const IGNORED_BLOCKS = new Set(["Air", "Toxic Waste", "Bedrock", "Code Block"]);
let novaUpdateElapsedMs = 0;

function updateNovaMatter() {
  const players = api.getPlayerIds();

  for (const playerId of players) {
    // Check what item the player is currently holding
    const held = api.getHeldItem(playerId);
    if (!held || held.name !== "Nova Matter") continue;

    const pos = api.getPosition(playerId);
    if (!pos) continue;

    const px = Math.floor(pos[0]);
    const py = Math.floor(pos[1]);
    const pz = Math.floor(pos[2]);

    for (let dx = -RADIUS; dx <= RADIUS; dx++) {
      for (let dy = -RADIUS; dy <= RADIUS; dy++) {
        for (let dz = -RADIUS; dz <= RADIUS; dz++) {
          // Keep the affected area spherical
          if (dx * dx + dy * dy + dz * dz > RADIUS * RADIUS) continue;

          const bx = px + dx;
          const by = py + dy;
          const bz = pz + dz;

          const currentBlock = api.getBlock(bx, by, bz);
          if (currentBlock && !IGNORED_BLOCKS.has(currentBlock)) {
            api.setBlock(bx, by, bz, "Toxic Waste");
          }
        }
      }
    }
  }
}

function tick(ms) {
  novaUpdateElapsedMs += ms;
  if (novaUpdateElapsedMs >= 500) {
    novaUpdateElapsedMs = 0;
    updateNovaMatter();
  }
}
