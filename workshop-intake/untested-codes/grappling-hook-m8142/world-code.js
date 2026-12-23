// ============================================================
// GRAPPLE HOOK — Stick · Right-click to grapple · No cooldown
// !gh → get Grapple Hook (Stick)
// Right-click while holding it → grapple where you look
// ============================================================

const HOOK_NAME = "Grapple Hook";
const POWER = 1.35;
const UP_BOOST = 0.35;

function say(id, msg, color) {
  try { api.sendMessage(id, msg, { color: color || "white" }); } catch (e) {}
}

function broadcast(msg, color) {
  try {
    api.broadcastMessage([{ str: msg, style: { color: color || "yellow" } }]);
  } catch (e) {
    try {
      const ids = api.getPlayerIds() || [];
      for (let i = 0; i < ids.length; i++) api.sendMessage(ids[i], msg, { color: color || "yellow" });
    } catch (e2) {}
  }
}

function held(id) {
  try {
    const it = api.getHeldItem && api.getHeldItem(id);
    if (!it) return null;
    const n = String(it.name || "");
    const dn = it.attributes && it.attributes.customDisplayName
      ? String(it.attributes.customDisplayName)
      : "";
    return { name: n, display: dn };
  } catch (e) {
    return null;
  }
}

function isHook(id) {
  const h = held(id);
  if (!h) return false;
  return h.display === HOOK_NAME;
}

function facing(id) {
  try {
    if (api.getPlayerFacingInfo) {
      const f = api.getPlayerFacingInfo(id);
      if (f && f.dir) return f.dir;
    }
  } catch (e) {}
  try {
    if (api.getPlayerLookVector) return api.getPlayerLookVector(id);
  } catch (e) {}
  return [0, 0.2, 1];
}

function particles(id) {
  try {
    const p = api.getPosition(id);
    if (!p) return;
    const x = Array.isArray(p) ? p[0] : p.x;
    const y = Array.isArray(p) ? p[1] : p.y;
    const z = Array.isArray(p) ? p[2] : p.z;
    api.playParticleEffect({
      dir1: [-1, 0, -1],
      dir2: [1, 1.5, 1],
      pos1: [x - 0.6, y, z - 0.6],
      pos2: [x + 0.6, y + 1.6, z + 0.6],
      texture: "drift",
      minLifeTime: 0.2,
      maxLifeTime: 0.6,
      minEmitPower: 1,
      maxEmitPower: 2.5,
      minSize: 0.2,
      maxSize: 0.5,
      manualEmitCount: 18,
      gravity: [0, 0.4, 0],
      colorGradients: [
        { timeFraction: 0, minColor: [80, 200, 255, 0.9], maxColor: [180, 255, 255, 0.9] },
        { timeFraction: 1, minColor: [40, 100, 255, 0.2], maxColor: [120, 180, 255, 0.2] }
      ],
      blendMode: 1
    });
  } catch (e) {}
}

function doGrapple(id) {
  if (!isHook(id)) return;

  const dir = facing(id);
  const dx = (dir[0] || 0) * POWER * 28;
  const dy = ((dir[1] || 0) * POWER * 28) + UP_BOOST * 18;
  const dz = (dir[2] || 0) * POWER * 28;

  try {
    if (api.applyImpulse) api.applyImpulse(id, dx, dy, dz);
    else if (api.setVelocity) api.setVelocity(id, dx, dy, dz);
  } catch (e) {}

  particles(id);
  try { api.playSound(id, "whoosh", 0.7, 1.2); } catch (e) {}
}

// when code is pasted / world loads
broadcast("Type !gh to get the grappling hook!", "yellow");

onPlayerJoin = (id) => {
  say(id, "Type !gh to get the grappling hook!", "yellow");
};

onPlayerChat = (id, message) => {
  if (!message || message.charAt(0) !== "!") return;
  const cmd = String(message).trim().toLowerCase().split(/\s+/)[0];

  if (cmd === "!gh" || cmd === "!grapplehook") {
    try {
      api.giveItem(id, "Stick", 1, {
        customDisplayName: HOOK_NAME,
        customDescription: "Right-click to grapple!"
      });
      say(id, "Grapple Hook given — right-click to use!", "lime");
    } catch (e) {
      say(id, "Could not give hook.", "red");
    }
    return false;
  }

  // backup if right-click fails on some clients
  if (cmd === "!grapple" || cmd === "!g") {
    if (!isHook(id)) {
      say(id, "Hold the Grapple Hook first (!gh)", "red");
      return false;
    }
    doGrapple(id);
    return false;
  }
};

// --- RIGHT CLICK / USE HOOKS (covers different Bloxd builds) ---
onPlayerClick = (id) => { doGrapple(id); };

press = (id, key) => {
  // some clients send right click / use here
  try {
    const k = String(key || "").toLowerCase();
    if (k === "right" || k === "use" || k === "r" || k === "mouse1" || k === "mouse2") {
      doGrapple(id);
    }
  } catch (e) {}
};

// if this world supports use-item callback
try {
  onPlayerUseItem = (id) => { doGrapple(id); };
} catch (e) {}
