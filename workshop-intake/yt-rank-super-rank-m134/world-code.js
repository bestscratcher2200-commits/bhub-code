function onPlayerChat(playerId, msg) {
playerName = api.getEntityName(playerId)
if (playerName === "NotKForKills")  //Change my Name To YOURS
{
api.broadcastMessage([
                      {str:"[", style:{color:"lightgray"}},
                      {icon:"youtube", style:{color:"red"}},
                      {str:" You", style:{color:"white"}},
                      {str:"Tuber", style:{color:"red"}},
                      {str:"] ", style:{color:"lightgray"}},
                      {str:"[", style:{color:"gold"}},
                      {icon:"zap", style:{color:"gold"}},
                      {str:" Super] ", style:{color:"gold"}},
                      {str:playerName + ": ", style:{color:"#C524FF", fontWeight:"bold"}},
                      {str:msg, style:{color:"white"}}])
return false;
}
}
