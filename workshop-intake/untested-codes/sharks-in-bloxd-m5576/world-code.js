/* Made in Mesh Studio · bloxdhub.com
Paste into a Code Block, close its editor, then right-click to spawn.
Each use creates a new static, non-colliding model. Meshes are not saved terrain.
Your facing direction chooses which side it spawns on; it stands on the ground there. */
(() => {
  const parts = [[{"blockName":"Light Gray Concrete","size":[2.5,1.25,1]},[0.2975,0,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Light Gray Concrete","size":[1.25,0.5,0.8]},[1.9225,0.6,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Block of Quartz","size":[0.51,0.65,1.02]},[1.2975,0,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Block of Quartz","size":[0.2,0.55,1.02]},[0.9475,0,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Block of Quartz","size":[1.2,0.25,1.02]},[0.2475,0,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Gray Concrete","size":[0.1,0.6,1.1]},[1.0975,0.2,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Gray Concrete","size":[0.1,0.8,1.1]},[0.6975,0.1,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Light Gray Concrete","size":[0.45,0.1,0.7]},[0.4275,0.113,0.8],[-0.2618,0,0],"BloxdBlock"],[{"blockName":"Gray Concrete","size":[0.1,0.8,1.1]},[0.8975,0.1,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Block of Quartz","size":[0.61,0.45,1.02]},[-0.6525,0,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Block of Quartz","size":[0.11,0.55,1.02]},[-0.9025,0,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Block of Quartz","size":[0.61,0.35,0.82]},[2.2475,0.5,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Block of Quartz","size":[0.4,0.25,0.82]},[1.7475,0.5,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Black Concrete","size":[0.3,0.15,0.82]},[2.0975,0.855,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Block of Quartz","size":[1,0.15,0.8]},[1.8621,0.2712,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Light Gray Concrete","size":[0.7,0.1,1.25]},[0.2214,1.2459,0],[-2.3562,-1.5708,-1.5708],"BloxdBlock"],[{"blockName":"Light Gray Concrete","size":[0.45,0.1,0.7]},[0.4375,0.113,-0.8],[0.2618,0,0],"BloxdBlock"],[{"blockName":"Red Concrete","size":[0.9,0.1,0.6]},[2.0475,0.5,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Red Concrete","size":[0.9,0.1,0.6]},[1.8475,0.35,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Light Gray Concrete","size":[1,0.65,0.6]},[-1.4525,0.3,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Block of Quartz","size":[0.61,0.25,0.62]},[-1.6525,0.3,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Block of Quartz","size":[0.6,0.15,0.62]},[-1.2525,0.3,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Light Gray Concrete","size":[0.4,0.25,0.2]},[-2.0525,0.5,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Block of Quartz","size":[0.2,0.1,0.22]},[-2.0525,0.5,-0.0517],[0,0,0],"BloxdBlock"],[{"blockName":"Light Gray Concrete","size":[0.4,0.85,0.1]},[-2.3525,0.2,-0.0517],[0,0,0],"BloxdBlock"]];
  const dir = api.getPlayerFacingInfo(myId).dir;
  const length = Math.hypot(dir[0], dir[2]);
  const dx = length > 0.01 ? dir[0] / length : 0;
  const dz = length > 0.01 ? dir[2] / length : 1;
  const reach = 5.8;
  const x = thisPos[0] + 0.5 + dx * reach, z = thisPos[2] + 0.5 + dz * reach;
  let ground = thisPos[1];
  for (let y = thisPos[1] + 8; y >= thisPos[1] - 24; y--) {
    if (api.getBlockSolidity(Math.floor(x), y, Math.floor(z))) { ground = y + 1; break; }
  }
  const created = [];
  try {
    for (const [opts, p, r, type = "Box"] of parts) {
      const id = api.attemptCreateMeshEntity(type, opts);
      if (id == null) throw new Error("Mesh limit reached. Remove unused meshes and try again.");
      created.push(id);
      api.setPosition(id, x + p[0], ground + p[1], z + p[2]);
      api.setEntityRotation(id, r[0], r[1], r[2]);
    }
    api.sendMessage(myId, "Spawned " + created.length + " mesh parts.");
  } catch (error) {
    for (const id of created) api.deleteMeshEntity(id);
    api.sendMessage(myId, "Model could not spawn: " + String(error.message || error));
  }
})();
