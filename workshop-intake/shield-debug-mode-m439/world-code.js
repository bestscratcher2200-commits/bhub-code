// Scroll down for notes!
// These are all the main variables used. Change them however you like! :D
var shieldName = "Simple Shield";
var shieldDesc = "Hold me to protect yourself :D";
var shieldItem = "Pine Door";
var effectName = "critical_hit";
var knockbackResLvl = 15;
var minHearts = 100;
var SlotLH = 0;
var shieldProt = 15;

// Shield function and node attachments
function tick() {
  for (let playerId of api.getPlayerIds()) {
    var p = playerId;
    let hearts = api.getHealth(p);
    let heldItem = api.getHeldItem(p);
    let ItemDT = api.getItemSlot(p, SlotLH);
    let CurrentShield = api.getShieldAmount(p);
    if (api.getItemSlot(p, SlotLH)) {
      if (api.getHealth(p)) {
        if (heldItem && heldItem.name === shieldItem || ItemDT.name === shieldItem) {
          if (hearts < minHearts) {
            api.setShieldAmount(playerId, shieldProt);
            api.updateEntityNodeMeshAttachment(p, "TorsoNode", "BloxdBlock", { blockName: shieldItem, size: 0.7, meshOffset: [0, 0, 0] }, [0.3, 0.3, 0.3], [0, 3.1, 0]);
          } else {
            api.updateEntityNodeMeshAttachment(p, "TorsoNode", "BloxdBlock", { blockName: shieldItem, size: 0.7, meshOffset: [0, 0, 0] }, [0.5, 0.2, 0], [0, 1.5, 0]);
          }
          if (CurrentShield <= shieldProt) {
            if (CurrentShield <= 1) api.setShieldAmount(p, shieldProt);
            else api.setShieldAmount(p, shieldProt);
          } else api.setShieldAmount(p, CurrentShield);
        } else {
          api.updateEntityNodeMeshAttachment(p, "TorsoNode", "BloxdBlock", { blockName: shieldItem, size: 0, meshOffset: [0, 0, 0] }, [0, 0, 0], [0, 0, 0]);
        }
      } else {
        if (heldItem && heldItem.name === shieldItem || ItemDT.name === shieldItem) {
          api.updateEntityNodeMeshAttachment(p, "TorsoNode", "BloxdBlock", { blockName: shieldItem, size: 0.7, meshOffset: [0, 0, 0] }, [0.5, 0.2, 0], [0, 1.5, 0]);
        } else api.updateEntityNodeMeshAttachment(p, "TorsoNode", "BloxdBlock", { blockName: shieldItem, size: 0, meshOffset: [0, 0, 0] }, [0, 0, 0], [0, 0, 0]);
      }
      if (ItemDT.name === shieldItem) api.applyEffect(p, "Left Hand", null, { displayName: "Left Hand", icon: shieldItem });
      else api.removeEffect(playerId, "Left Hand");
    } else api.removeEffect(playerId, "Left Hand");
  }
}

function particle(x, y, z) {
  y += 1;
  api.playParticleEffect({
    dir1: [-1, -1, -1], dir2: [1, 1, 1], pos1: [x, y, z], pos2: [x + 1, y + 1, z + 1],
    texture: effectName, minLifeTime: 0.2, maxLifeTime: 0.6, minEmitPower: 2, maxEmitPower: 2,
    minSize: 0.25, maxSize: 0.50, manualEmitCount: 5, gravity: [0, -10, 0],
    colorGradients: [{ timeFraction: 0, minColor: [60, 60, 150, 1], maxColor: [200, 200, 255, 1] }],
    velocityGradients: [{ timeFraction: 0, factor: 1, factor2: 1 }], blendMode: 1
  });
}
function Effect(attacker, v, dmg, ItemNameV) {
  let hearts = api.getHealth(v);
  let ItemDT = api.getItemSlot(v, SlotLH);
  if (api.getItemSlot(v, SlotLH)) {
    if (ItemNameV === shieldItem || ItemDT.name === shieldItem) {
      if (hearts < minHearts + 1) {
        api.applyEffect(v, "Slowness", 100, { inbuiltLevel: knockbackResLvl });
        let [x, y, z] = api.getPosition(v);
        particle(x, y, z);
      }
    }
  }
}
onPlayerDamagingOtherPlayer = (attacker, victim, dmg, weaponName) => { Effect(attacker, victim, dmg, weaponName); };
onMobDamagingPlayer = (attacker, victim, dmg, weaponName) => { Effect(attacker, victim, dmg, weaponName); };
