// ===== UPDATES NPC FULL =====
const UPDATES_PRESET={skin:"skin_0_10",hat:"hat_28_2",head:"head_2_4",eyebrows:"eyebrows_2_4",eyes:"eyes_2_1",back:"back_15",body:"body_29_1",legs:"legs_12_5",shoes:"shoes_11_5"};
const UPDATES_MESH_POS=[-4.45,59.00,-3.42];
var updatesMeshId=null;
var lastUpdatesMeshMsgTime={};
const dialogueTimers={};

function hexToRgb(hex){hex=hex.replace("#","");return[parseInt(hex.slice(0,2),16),parseInt(hex.slice(2,4),16),parseInt(hex.slice(4,6),16)];}
function rgbToHex(r,g,b){return"#"+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");}
function gradientName(name,color1,color2){let c1=hexToRgb(color1),c2=hexToRgb(color2),out=[];for(let i=0;i<name.length;i++){let t=name.length<=1?0:i/(name.length-1);out.push({str:name[i],style:{color:rgbToHex(c1[0]+(c2[0]-c1[0])*t,c1[1]+(c2[1]-c1[1])*t,c1[2]+(c2[2]-c1[2])*t),fontWeight:"bold"}});}return out;}

function showDialogue(playerId,line,speakerName){
 try{api.setClientOption(playerId,"dialogue",{line:line,speakerName:speakerName,voice:"regular"});}catch(e){}
 dialogueTimers[playerId]=100;
}
function dialogueTick(){
 for(const playerId in dialogueTimers){
  dialogueTimers[playerId]--;
  if(dialogueTimers[playerId]<=0){
   try{api.setClientOption(playerId,"dialogue",null);}catch(e){}
   delete dialogueTimers[playerId];
  }
 }
}

function applyUpdatesMeshNameTag(meshId){
 try{api.setTargetedPlayerSettingForEveryone(meshId,"nameTagInfo",{
  content:gradientName("Updates","#6D28D9","#E879F9"),
  backgroundColor:"rgba(0,0,0,0)",
  subtitle:[{str:"Press for Updates",style:{color:"#C084FC"}}]
 },true);}catch(e){}
}

function createUpdatesMesh(){
 try{
  if(updatesMeshId!==null)return;
  let meshId=api.attemptCreateMeshEntity("Person",{size:1,pose:"standing",textures:UPDATES_PRESET},"Updates");
  if(meshId!==null){
   updatesMeshId=meshId;
   api.setPosition(updatesMeshId,UPDATES_MESH_POS);
   api.setTargetedPlayerSettingForEveryone(updatesMeshId,"interactable",true,true);
   api.setTargetedPlayerSettingForEveryone(updatesMeshId,"interactionPrompt","Talk - Updates",true);
   applyUpdatesMeshNameTag(updatesMeshId);
  }
 }catch(e){}
}

function processUpdatesMeshClick(id){
 const now=Date.now();
 if(lastUpdatesMeshMsgTime[id]&&now-lastUpdatesMeshMsgTime[id]<500)return;
 lastUpdatesMeshMsgTime[id]=now;
 showDialogue(id,"Updates: New Element Dragon Way of Gods and DarkHell Burning Flames!!","Updates");
}

function updatesMeshTick(){
 try{if(updatesMeshId===null)createUpdatesMesh();}catch(e){}
 dialogueTick();
}

createUpdatesMesh();

// ===== CALLBACKS =====
tick=()=>{
 updatesMeshTick();
};

onPlayerJoin=(pid)=>{
 createUpdatesMesh();
};

onPlayerAttemptAltAction=(playerId,x,y,z,block,targetEId)=>{
 if(targetEId!==undefined&&targetEId!==null&&String(targetEId)===String(updatesMeshId)){
  processUpdatesMeshClick(playerId);
  return "preventAction";
 }
};

onPlayerAltAction=(playerId,x,y,z,block,targetEId)=>{
 if(targetEId!==undefined&&targetEId!==null&&String(targetEId)===String(updatesMeshId)){
  processUpdatesMeshClick(playerId);
  return "preventAction";
 }
 if(x!==undefined&&x!==null&&Math.hypot(x-UPDATES_MESH_POS[0],y-UPDATES_MESH_POS[1],z-UPDATES_MESH_POS[2])<=3){
  processUpdatesMeshClick(playerId);
  return "preventAction";
 }
};
