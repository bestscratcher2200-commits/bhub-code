// Source: https://bloxdhub.com/workshop/more-capes-updated-m7426/code
// Complete World Code from both live-page chunks.
const rainbowPlayers = {};
const rainbowSequence = ["yellow cape","blue cape","red cape","lime cape","orange cape","light blue cape","green cape","white cape"];
let timerMs = 0;
let colorIndex = 0;
function applyCape(playerId, capeName) {
  if (capeName === "no cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "nothing", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "nothing", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "blue cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Draugr Reaver Spawn Orb", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Blue Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "gray cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Gray Firecracker Pebble", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Gray Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "light gray cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Light Gray Firecracker Pebble", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Light Gray Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "pink cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Pig Spawn Orb", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Pink Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "geo cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Geo Shard", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.3],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Geo Crossbow", size: 0.4, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, -0.75]);
  }
  if (capeName === "astral cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Astral Shard", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.3],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Astral Crossbow", size: 0.4, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, -0.75]);
  }
  if (capeName === "white cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Snowball", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "White Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "lime cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Draugr Zombie Spawn Orb", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Lime Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "light blue cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Gold Clock", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Light Blue Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "purple cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Astral Shard", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Purple Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "black cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Draugr Warper Spawn Orb", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Black Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "brown cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Fallen Pine Cone", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 1.6]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Brown Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "orange cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Orange Firecracker Pebble", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Orange Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "green cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Draugr Zombie Spawn Orb", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Green Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "red cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Red Pyreside", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Red Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
  if (capeName === "yellow cape") {
    api.updateEntityNodeMeshAttachment(playerId,"HeadMesh","BloxdBlock",{ blockName: "Gold Fragment", size: 0.25, meshOffset: [0, 0, 0] },[0, -0.35, -0.5],[-0.4, 3.15, 0]);
    api.updateEntityNodeMeshAttachment(playerId,"TorsoNode","BloxdBlock",{ blockName: "Yellow Carpet", size: 0.45, meshOffset: [0, 0, 0] },[0, 0.35, -0.3],[-0.4, 3.15, 1.6]);
  }
}
onPlayerChat = (playerId, msg) => {
  const text = msg.toLowerCase();
  if (text === "rainbow cape") { rainbowPlayers[playerId] = true; applyCape(playerId, rainbowSequence[colorIndex]); }
  else { delete rainbowPlayers[playerId]; applyCape(playerId, text); }
};
tick = (ms) => {
  timerMs += ms;
  if (timerMs >= 200) {
    timerMs -= 200;
    colorIndex = (colorIndex + 1) % rainbowSequence.length;
    for (const playerId in rainbowPlayers) applyCape(playerId, rainbowSequence[colorIndex]);
  }
};
onPlayerLeave = (playerId) => { delete rainbowPlayers[playerId]; };
