// Optional pronunciation clips for devices without a Japanese system voice.
// Keep media lifetime independent of the word queue and the student's score.
const backup21=(()=>{
 const words={'つもる':'tsumoru','庭に雪が積もった。':'niwa','おきる':'rise','七時に起きます。':'morning','かきなおす':'rewrite','住所を間違えたので、書き直した。':'address'}
 let active=null
 function stop(){
   const player=active;active=null
   if(player){player.onended=player.onerror=player.onplaying=null;player.pause()}
 }
 function play(key,status,fail){
   stop()
   const name=typeof key==='number'&&key>=48&&key<=53?'coast'+key:words[key]
   if(!name||!window.Audio)return fail()
   const player=new Audio('voice/'+name+'.mp3')
   active=player
   const reject=()=>{
     if(active!==player)return
     stop();status('');fail()
   }
   player.onplaying=()=>{if(active===player)status('正在朗读…')}
   player.onended=()=>{if(active===player){active=null;status('')}}
   player.onerror=reject
   try{player.play()?.catch(reject)}catch{reject()}
 }
 window.addEventListener?.('pagehide',stop)
 return {stop,play,available:key=>Boolean(words[key]||typeof key==='number'&&key>=48&&key<=53)}
})()
