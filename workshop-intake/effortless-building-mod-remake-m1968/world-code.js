/* --- STARTUP ANNOUNCEMENT --- */
api.broadcastMessage("🏗️ --- EFFORTLESS BUILDER MOD LOADED --- 🏗️", { color: "lime", fontWeight: "bold" });
api.broadcastMessage("Commands: !build to start, !off to stop.", { color: "white" });
api.broadcastMessage("Instructions: Right-Click with blocks to Build. Left-Click with 'Destroy' stick to Clear.", { color: "white" });

/* --- DATA STORAGE --- */
if (typeof _EB === 'undefined') { _EB = {}; }
_EBDELAY = {};
_EBQ = [];

isBuildBlock = (n) => {
    var bad = ["Pickaxe", "Axe", "Sword", "Spade", "Hoe", "Hammer", "Bow", "Crossbow", "Dagger", "Rod", "Medkit", "Orb", "Launcher", "RPG", "Potion", "Dangling", "Pebble", "Arrow", "Wand", "Torch", "Sapling", "Flower", "Ladder", "Vines", "Door", "Trapdoor", "Spawn"];
    for (var i = 0; i < bad.length; i++) { if (n.includes(bad[i])) return false; }
    return true;
};

onPlayerChat = (id, msg) => {
    if (msg === "!build") {
        if (!api.getClientOption(id, "creative")) {
            api.sendMessage(id, "❌ Error: You must be in Creative Mode!", { color: "red" });
            return false;
        }
        _EB[id] = { st: 0, a: null, b: null, mode: "build", timer: 0 };
        api.removeItemName(id, "Stick", 99);
        api.giveItem(id, "Stick", 1, { customDisplayName: "Destroy" });
        api.sendMessage(id, "🏗️ Builder ON.", { color: "lime" });
        return false;
    }
    if (msg === "!off") {
        if (_EB[id]) {
            api.removeItemName(id, "Stick", 99);
            api.setClientOption(id, "middleTextLower", "");
            delete _EB[id];
            api.sendMessage(id, "🏗️ Builder OFF.", { color: "white" });
        }
        return false;
    }
    return true;
};

/* THE CORE ENGINE */
runEB = (id, coords, isAlt) => {
    var d = _EB[id];
    if (!d || !coords) return;

    var held = api.getHeldItem(id);
    if (!held || held.name.includes("Orb") || held.name.includes("Spawn") || held.name.includes("Wand")) return;

    var isStick = (held.name === "Stick" && held.attributes && held.attributes.customDisplayName === "Destroy");
    var isBlock = isBuildBlock(held.name);

    /* CANCEL LOGIC */
    if (d.st === 1) {
        if ((d.mode === "build" && !isAlt) || (d.mode === "delete" && isAlt)) {
            d.st = 3;
            d.timer = Date.now() + 800;
            api.setClientOption(id, "middleTextLower", "");
            api.sendMessage(id, "Cancelled.", { color: "red" });
            return;
        }
    }

    if ((isAlt && !isBlock) || (!isAlt && !isStick)) return;

    var now = Date.now();
    if (_EBDELAY[id] && now - _EBDELAY[id] < 400) return;
    _EBDELAY[id] = now;

    /* USE EXACT COORDINATES FROM TARGET INFO */
    var posSet = [Math.floor(coords[0]), Math.floor(coords[1]), Math.floor(coords[2])];

    if (d.st === 0) {
        d.a = posSet;
        d.mode = isAlt ? "build" : "delete";
        d.st = 1;
        var hint = d.mode === "build" ? "Left-Click to cancel" : "Right-Click to cancel";
        api.setClientOption(id, "middleTextLower", hint);
        api.sendMessage(id, "Point A Set!", { color: "aqua" });
    } else if (d.st === 1) {
        d.b = posSet;
        d.st = 2;
        d.timer = now + 2000;
        api.setClientOption(id, "middleTextLower", "");
        api.playSound(id, "cloth1", 1, 2);
        api.sendMessage(id, "Point B Set!", { color: "lime" });

        var minX=Math.min(d.a[0],d.b[0]), maxX=Math.max(d.a[0],d.b[0]), minY=Math.min(d.a[1],d.b[1]), maxY=Math.max(d.a[1],d.b[1]), minZ=Math.min(d.a[2],d.b[2]), maxZ=Math.max(d.a[2],d.b[2]);
        var type = d.mode === "delete" ? "Air" : held.name;
        if ((maxX-minX+1)*(maxY-minY+1)*(maxZ-minZ+1) > 4000) { api.sendMessage(id, "⚠️ Area too large!", {color:"orange"}); d.st=0; return; }

        var list = [];
        var mx=(minX+maxX)/2, my=(minY+maxY)/2, mz=(minZ+maxZ)/2;
        for(var ix=minX; ix<=maxX; ix++){for(var iy=minY; iy<=maxY; iy++){for(var iz=minZ; iz<=maxZ; iz++){
            var dist = Math.sqrt(Math.pow(ix-mx,2)+Math.pow(iy-my,2)+Math.pow(iz-mz,2));
            list.push({x:ix, y:iy, z:iz, d:dist});
        }}}
        list.sort((a,b)=>a.d-b.d);
        for(var k=0; k<list.length; k++){ _EBQ.push({x:list[k].x, y:list[k].y, z:list[k].z, type:type}); }
    }
};

onPlayerAttemptAltAction = (id, x, y, z) => {
    if(_EB[id]) {
        var t = api.getPlayerTargetInfo(id);
        /* For Building: Use the adjacent (empty) space coordinate */
        if (t && t.adjacent) runEB(id, t.adjacent, true);
        return "preventAction";
    }
};

onPlayerClick = (id, alt) => {
    if (_EB[id]) {
        var t = api.getPlayerTargetInfo(id);
        if (!t || !t.position) {
            /* Sky Logic: Use player's current lower-body position */
            var p = api.getPosition(id);
            if (p && !isNaN(p[0])) runEB(id, [p[0], p[1], p[2]], alt);
        } else if (!alt) {
            /* For Destroying: Use the targeted block's actual coordinate */
            runEB(id, t.position, false);
        } else {
            /* Trigger cancel if Right-Clicked while in stick mode */
            runEB(id, t.adjacent, true);
        }
    }
};

tick = (ms) => {
    var now = Date.now();
    var players = api.getPlayerIds();
    for (var i = 0; i < players.length; i++) {
        var pId = players[i];
        var d = _EB[pId];
        if (d && !api.getClientOption(pId, "creative")) {
            api.removeItemName(pId, "Stick", 99);
            api.setClientOption(pId, "middleTextLower", "");
            delete _EB[pId]; continue;
        }
        if (!d || d.st === 0) continue;
        if (now > d.timer && (d.st === 2 || d.st === 3)) { d.st = 0; d.a = null; d.b = null; continue; }

        var p1 = d.a, p2 = d.b;
        if (d.st === 1) {
            var t = api.getPlayerTargetInfo(pId);
            if (t && t.position) {
                /* Real-time preview uses adjacent for build, position for delete */
                p2 = (d.mode === "build") ? t.adjacent : t.position;
            } else {
                var cur = api.getPosition(pId);
                if (cur) p2 = [Math.floor(cur[0]), Math.floor(cur[1]), Math.floor(cur[2])];
            }
        }
        if (p1 && p2) {
            var v2 = [p2[0], p2[1], p2[2]];
            if (v2[0] === p1[0]) v2[0] += 0.8;
            if (v2[1] === p1[1]) v2[1] += 0.8;
            if (v2[2] === p1[2]) v2[2] += 0.8;
            var col = (d.st === 3 || d.mode === "delete") ? [255, 0, 0, 1] : (d.st === 2 ? [0, 255, 150, 1] : [255, 255, 255, 1]);
            for (var j = 0; j < 2; j++) {
                var r = Math.random(), e = Math.floor(Math.random() * 12), rx, ry, rz;
                if (e < 4) { rx = p1[0]+(v2[0]-p1[0])*r; ry = (e<2?p1[1]:v2[1]); rz = (e%2==0?p1[2]:v2[2]); }
                else if (e < 8) { var l=e-4; rx = (l<2?p1[0]:v2[0]); ry = p1[1]+(v2[1]-p1[1])*r; rz = (l%2==0?p1[2]:v2[2]); }
                else { var k=e-8; rx = (k<2?p1[0]:v2[0]); ry = (k%2==0?p1[1]:v2[1]); rz = p1[2]+(v2[2]-p1[2])*r; }
                if (!isNaN(rx)) { api.playParticleEffect({ texture: "square_particle", minLifeTime: 3, maxLifeTime: 3, minEmitPower: 0, maxEmitPower: 0, minSize: 0.2, maxSize: 0.2, gravity: [0, 0, 0], blendMode: 1, hideDist: 100, manualEmitCount: 1, pos1: [rx+0.5, ry+0.1, rz+0.5], pos2: [rx+0.5, ry+0.1, rz+0.5], dir1: [0, 0, 0], dir2: [0, 0, 0], velocityGradients: [{ timeFraction: 0, factor: 0, factor2: 0 }], colorGradients: [{ timeFraction: 0, minColor: col, maxColor: col }] }); }
            }
        }
    }
    if (_EBQ.length > 0) {
        var b = Math.min(_EBQ.length, 50);
        for (var q = 0; q < b; q++) {
            var it = _EBQ.shift();
            if (it) api.setBlock(it.x, it.y, it.z, it.type);
        }
    }
};

onPlayerLeave = (id) => { delete _EB[id]; };
