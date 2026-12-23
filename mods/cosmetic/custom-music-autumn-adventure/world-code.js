const BPM=100
const BEAT=60000/BPM
const SONG_BEATS=32
const SONG_LENGTH=SONG_BEATS*BEAT
let musicStarted=!1
let songStart=0
let lastElapsed=-1
const P={C3:0.50,D3:0.56,E3:0.63,F3:0.67,G3:0.75,A3:0.84,B3:0.94,C4:1.00,D4:1.12,E4:1.26,F4:1.33,G4:1.50,A4:1.68,B4:1.89,C5:2.00,D5:2.24,E5:2.52,F5:2.66,G5:3.00,A5:3.36,B5:3.78,C6:4.00,D6:4.49,E6:5.04,F6:5.33,G6:6.00,A6:6.73,B6:7.55}
let events=[]
function addNote(list,beat,sound,pitch,volume){list.push({time:beat*BEAT,sound:sound,pitch:pitch,volume:volume})}
addNote(events,0.0,"harp_pling",P.E5,0.85)
addNote(events,0.5,"harp_pling",P.G5,0.82)
addNote(events,1.0,"harp_pling",P.C6,0.88)
addNote(events,1.5,"harp_pling",P.B5,0.82)
addNote(events,2.0,"harp_pling",P.G5,0.86)
addNote(events,2.5,"harp_pling",P.E5,0.82)
addNote(events,3.0,"harp_pling",P.D5,0.88)
addNote(events,3.5,"harp_pling",P.G5,0.85)
addNote(events,4.0,"harp_pling",P.C6,0.90)
addNote(events,4.5,"harp_pling",P.E6,0.90)
addNote(events,5.0,"harp_pling",P.D6,0.86)
addNote(events,5.5,"harp_pling",P.A5,0.82)
addNote(events,6.0,"harp_pling",P.G5,0.86)
addNote(events,6.5,"harp_pling",P.B5,0.88)
addNote(events,7.0,"harp_pling",P.E6,0.92)
addNote(events,7.5,"harp_pling",P.C6,0.88)
addNote(events,8.0,"harp_pling",P.A5,0.86)
addNote(events,8.5,"harp_pling",P.C6,0.88)
addNote(events,9.0,"harp_pling",P.F6,0.92)
addNote(events,9.5,"harp_pling",P.E6,0.88)
addNote(events,10.0,"harp_pling",P.C6,0.88)
addNote(events,10.5,"harp_pling",P.A5,0.84)
addNote(events,11.0,"harp_pling",P.G5,0.88)
addNote(events,11.5,"harp_pling",P.E5,0.82)
addNote(events,12.0,"harp_pling",P.C5,0.85)
addNote(events,12.5,"harp_pling",P.G5,0.90)
addNote(events,13.0,"harp_pling",P.C6,0.95)
addNote(events,13.5,"harp_pling",P.G6,0.95)
addNote(events,14.0,"harp_pling",P.E6,0.90)
addNote(events,14.5,"harp_pling",P.C6,0.88)
addNote(events,15.0,"harp_pling",P.A5,0.86)
addNote(events,15.5,"harp_pling",P.G5,0.82)
addNote(events,16.0,"harp",P.G5,0.55)
addNote(events,17.0,"harp",P.B5,0.55)
addNote(events,18.0,"harp",P.E6,0.58)
addNote(events,19.0,"harp",P.C6,0.55)
addNote(events,20.0,"harp",P.A5,0.55)
addNote(events,21.0,"harp",P.C6,0.58)
addNote(events,22.0,"harp",P.F6,0.60)
addNote(events,23.0,"harp",P.E6,0.55)
addNote(events,24.0,"harp",P.G5,0.55)
addNote(events,25.0,"harp",P.C6,0.58)
addNote(events,26.0,"harp",P.E6,0.60)
addNote(events,27.0,"harp",P.G6,0.62)
addNote(events,28.0,"harp",P.F6,0.58)
addNote(events,29.0,"harp",P.E6,0.55)
addNote(events,30.0,"harp",P.C6,0.55)
addNote(events,31.0,"harp",P.G5,0.52)
const bass=[[0,P.C3],[1,P.C3],[2,P.G3],[3,P.C3],[4,P.A3],[5,P.A3],[6,P.E3],[7,P.A3],[8,P.F3],[9,P.F3],[10,P.C3],[11,P.F3],[12,P.G3],[13,P.G3],[14,P.D3],[15,P.G3],[16,P.C3],[17,P.C3],[18,P.G3],[19,P.C3],[20,P.A3],[21,P.A3],[22,P.E3],[23,P.A3],[24,P.F3],[25,P.F3],[26,P.C3],[27,P.G3],[28,P.G3],[29,P.D3],[30,P.C3],[31,P.G3]]
for(let i=0;i<bass.length;i++){addNote(events,bass[i][0],"bass",bass[i][1],0.82)}
const bassAttacks=[[0,P.C3],[2,P.G3],[4,P.A3],[6,P.E3],[8,P.F3],[10,P.C3],[12,P.G3],[14,P.D3],[16,P.C3],[18,P.G3],[20,P.A3],[22,P.E3],[24,P.F3],[26,P.C3],[28,P.G3],[30,P.C3]]
for(let i=0;i<bassAttacks.length;i++){addNote(events,bassAttacks[i][0],"bassattack",bassAttacks[i][1],0.78)}
const kicks=[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30]
for(let i=0;i<kicks.length;i++){addNote(events,kicks[i],"bd",1,0.90)}
const extraKicks=[3.5,7.5,11.5,15.5,19.5,23.5,27.5,31.5]
for(let i=0;i<extraKicks.length;i++){addNote(events,extraKicks[i],"bd",0.95,0.65)}
const snares=[1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31]
for(let i=0;i<snares.length;i++){addNote(events,snares[i],"snare",1,0.72)}
for(let i=0;i<64;i++){let beat=i*0.5
addNote(events,beat,"hat",i%4===0?1.05:0.95,i%2===0?0.42:0.32)}
const accents=[[3.75,P.C6],[7.75,P.E6],[11.75,P.G5],[15.75,P.C6],[19.75,P.E6],[23.75,P.F6],[27.75,P.G6],[31.75,P.C6]]
for(let i=0;i<accents.length;i++){addNote(events,accents[i][0],"harp_pling",accents[i][1],0.65)}
events.sort(function(a,b){if(a.time<b.time){return-1}else if(a.time>b.time){return 1}else{return 0}})
function startMusic(){musicStarted=!0
songStart=Date.now()
lastElapsed=-1}
onPlayerJoin=function(playerId){api.setClientOption(playerId,"musicVolumeLevel",0.75)
if(!musicStarted){startMusic()}}
tick=function(){if(musicStarted){let now=Date.now()
let elapsed=now-songStart
if(elapsed>=SONG_LENGTH){songStart=now
elapsed=0
lastElapsed=-1}
let previousElapsed=lastElapsed
if(previousElapsed<0){previousElapsed=-1}
for(let i=0;i<events.length;i++){let event=events[i]
if(event.time>previousElapsed&&event.time<=elapsed){api.broadcastSound(event.sound,event.volume,event.pitch)}}
lastElapsed=elapsed}}
//Made by _RedTurtle_, Enjoy :)
