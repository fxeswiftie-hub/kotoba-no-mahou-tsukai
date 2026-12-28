// Keep pre-profile keys intact. A tab never writes to another learner's namespace.
const Learner = (()=>{
 let all=[{id:'',name:'我的档案'}],id='',ac
 try{
   all=JSON.parse(localStorage.kotobaPeople||'null')||all
   id=all.find(x=>x.id===localStorage.kotobaActive)?.id||''
 }catch{}
 const prefix=id?'kotoba:'+id+':':''
 const getItem=k=>localStorage.getItem(prefix+k)
 const setItem=(k,v)=>localStorage.setItem(prefix+k,v)
 const store=new Proxy({getItem,setItem},{
   get:(o,k)=>o[k]||getItem(k),set(o,k,v){setItem(k,v);return true}
 })
 function switchTo(index,name){
   const people=JSON.parse(localStorage.kotobaPeople||'null')||all
   if(name){
     if(people.some(p=>p.name===name))throw Error('已经有同名档案，请换个名字。')
     index=people.push({id:Date.now().toString(36),name})-1
     localStorage.kotobaPeople=JSON.stringify(people)
   }
   localStorage.kotobaActive=people[index].id
   location.replace('index.html?v=dew17#profile')
   location.reload()
 }
 function enabled(){try{return store.sound17!=='off'}catch{return true}}
 function ping(){
   if(!enabled())return
   try{
     ac ||= new (window.AudioContext||window.webkitAudioContext)()
     if(ac.state==='suspended')ac.resume().catch(()=>{})
     const t=ac.currentTime
     for(const [f,vol,delay] of [[1046,.055,0],[1568,.033,.045],[2093,.009,.05]]){
       const osc=ac.createOscillator(),g=ac.createGain(),start=t+delay
       osc.frequency.value=f
       g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(vol,start+.012)
       g.gain.exponentialRampToValueAtTime(.0001,start+.32)
       osc.connect(g).connect(ac.destination);osc.start(start);osc.stop(start+.33)
     }
   }catch{}
 }
 const back='<svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="M15 5l-7 7 7 7"/></svg>'
 return {all,id,store,ping,enabled,switchTo,back}
})()
const vault=Learner.store
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
