// A visit is local to one learner. House actions never award, consume or change study progress.
const places31=[
 ['临水书湾',34,69,'看书 趴着发呆 把脚伸进水里'],
 ['荷花池',75,72,'撩水 喂鱼 放纸船 观察水灵'],
 ['卧榻',12,45,'钻进被窝 午睡 抱着精灵睡'],
 ['藏书阁',66,23,'爬书梯 翻旧书 整理收藏'],
 ['庭院',42,44,'种花 扫落叶 听雨 捕萤火虫'],
 ['茶室',20,60,'烧水 泡茶 做点心 招待精灵'],
 ['屋顶',80,11,'晒太阳 看月亮 等流星']
]
const mood31=['有点疲惫','很开心','不太想说话','心里有点乱','什么都不想做']
const glyph31=(d)=>'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const lantern31=glyph31('M20.6 14a9 9 0 0 1-10-11 9 9 0 1 0 10 11ZM17 3v6m-3-3h6')
const sun31=glyph31('M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1')
const flower31=glyph31('M12 11C4 2 1 13 12 20c11-7 8-18 0-9ZM12 7c-5-3-2-5 0-5s5 2 0 5Z')
const route31=glyph31('M3 20V6l6-3 6 3 6-3v14l-6 3-6-3zM9 3v14m6-11v14')
const bell31=glyph31('M4 10h4l5-5v14l-5-5H4zM16 9q3 3 0 6M19 6q6 6 0 12')
const sprite31=k=>'<i aria-hidden="true" class="sprite31 s31-'+k+'"></i>'
const leaf31='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 37C2 14 31 19 40 6Q43 40 7 37Z" stroke="#fff6cf" fill="#abc58a" stroke-width="2"/><path d="M2 44Q14 31 33 19M18 30l1-6M19 29l9-2" stroke="#65825a" fill="none" stroke-width="1.5"/></svg>'
const dots31=n=>Array.from({length:n},(_,i)=>'<i style="left:'+((17+i*47)%100)+'%;top:'+((i*59+14)%100)+'%;animation-delay:-'+(i*1.73)+'s"></i>').join('')
// Ambient rain and tiny splashes made locally, only after a gesture.
function soundscape31(){
 let ctx,shower
 function hush(){try{shower?.stop()}catch{}shower=null}
 function play(kind){
   if(!Learner.enabled())return
   try{
     ctx ||= new (window.AudioContext||window.webkitAudioContext)()
     if(ctx.state==='suspended')ctx.resume().catch(()=>{})
     const t=ctx.currentTime,g=ctx.createGain()
     g.connect(ctx.destination)
     if(kind==='rain'||kind==='water'){
       const src=ctx.createBufferSource(),rain=kind==='rain'
       const b=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),a=b.getChannelData(0)
       let v=0
       for(let i=0;i<a.length;i++){v=.86*v+.14*(Math.random()*2-1);a[i]=v+(Math.random()>.996 ? .15 : 0)}
       g.gain.setValueAtTime(.0001,t)
       g.gain.linearRampToValueAtTime(rain ? .21 : .29,t+(rain?1:.05))
       src.buffer=b;src.loop=rain
       if(rain){hush();shower=src}
       else{g.gain.exponentialRampToValueAtTime(.0001,t+.65);}
       src.start();if(!rain)src.stop(t+.66)
     }else{
       const osc=ctx.createOscillator()
       osc.frequency.setValueAtTime(kind==='chime'?1670:610,t)
       if(kind!=='chime')osc.frequency.exponentialRampToValueAtTime(970,t+.095)
       g.gain.setValueAtTime(.02,t);g.gain.exponentialRampToValueAtTime(.0001,t+(kind==='chime'?1.3:.32))
       osc.connect(g);osc.start();osc.stop(t+1.4)
     }
   }catch{}
 }
 return {play,hush,close(){hush();ctx?.close?.().catch(()=>{})}}
}

function enterRoom30(friend=-1){
 const room=$('haven30'),today=day25(),state=json17('room30',{})
 state.met ||= {}
 state.voices ||= {}
 state.stars ||= []
 state.kept ||= []
 state.prefs ||= {}
 if(state.day!==today){state.day=today;state.mood=null;state.swept=false}
 const quiet=()=>state.mood===2||state.mood===4
 const level=listening31(power16())
 const sound=soundscape31(),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
 const homePos=[[47,65],[42,84],[32,35]]
 let focus=39.5,scene=0,mode='',rain=false,timer,noticeTime,idle,tracking,resting=false,touched=0,floating=0
 let pageIndex=0,abandoned=false
 let session=0
 const hot=places31.map(([name],i)=>{
  const [px,py]=[[29.5,62],[72,68],[12,43],[64,26],[45,43],[21,60],[79,13]][i]
  return '<button id="where31-'+i+'" style="left:'+px+'%;top:'+py+'%" class="pin31" aria-label="'+name+'"><span>'+name+'</span></button>'
 }).join('')
 const cast=friends31.map((f,i)=>'<button id="guest31-'+i+'" class="person31 wisp31" aria-label="和'+f.name+'说话">'+spiritArt31(i)+'</button>').join('')
 const seats=friends31.map((f,i)=>'<button id="call31-'+i+'" aria-label="找'+f.name+'">'+spiritArt31(i)+'<span>'+f.name+'</span></button>').join('')
 panel.close()
 if(reader.open)reader.close()
 stopWord21()
 room.innerHTML='<div id="pan31" tabindex="-1"><div id="court31">'+
  '<img id="world31" draggable="false" src="art/court31.webp" alt="云上的小院。左侧卧榻和茶席，中间是树荫与临水书湾，右侧小桥通往藏书阁和荷花池。">'+
  '<div id="night31"></div><div id="spark31" aria-hidden="true">'+dots31(27)+'</div><div id="warm31"></div>'+
  '<div id="pot31" class="st31">'+sprite31(6)+'</div><div id="plant31" class="st31">'+sprite31(8)+'</div>'+
  '<div id="ship31" class="st31">'+sprite31(7)+'</div><div id="ground31">'+[35,41,47,51].map((x,i)=>'<i style="left:'+x+'%;top:'+(54+i%3*1.7)+'%;rotate:'+(i*52)+'deg">'+leaf31+'</i>').join('')+'</div>'+
  '<div id="shelf31" class="st31"></div><div id="jar31" class="st31"></div><div id="gift31" class="st31"></div><div id="fx31"></div>'+
  '<div id="me31" class="person31"></div>'+hot+cast+
  '<button id="page30" aria-label="翻开词书" title="翻开词书"></button></div></div>'+
  '<div id="weather31" aria-hidden="true"></div><div class="bar31"><button id="return30">'+Learner.back+'词书</button>'+
  '<div><button id="light30"></button><button id="atlas30">图鉴</button></div></div>'+
  '<button id="resume31" hidden>起身</button><div id="deck31"><div id="hint31" role="status"></div>'+
  '<div id="tray31"><button id="map31">'+route31+'<span>逛逛</span></button>'+seats+'<button id="mood31">'+flower31+'<span>心情</span></button></div>'+
  '<div id="slip31" hidden></div></div><div id="play31" hidden></div><div id="save31" role="alert"></div>'
 const pan=$('pan31'),world=$('court31'),slip=$('slip31'),tray=$('tray31'),play=$('play31')
 const hint=$('hint31'),fx=$('fx31')
 const attr=(key,val)=>room.setAttribute('data-'+key,val?'yes':'no')
 for(const k of ['still','dialog','game'])attr(k,false)
 const showHint=(msg,ms=3400)=>{
   clearTimeout(noticeTime);hint.textContent=msg;hint.hidden=!msg
   if(msg)noticeTime=setTimeout(()=>{hint.hidden=true},ms)
 }
 function keep(){
   try{vault.room30=JSON.stringify(state)}
   catch{$('save31').textContent='当前无法保存，请保留此页。'}
 }
 const place=(id,x,y,w)=>{
    const el=$(id)
    el.style.left=x+'%';el.style.top=y+'%';if(w)el.style.width=w+'%'
    return el
 }
 function aim(x,snap=false){
   focus=x
   const left=Math.min(pan.scrollWidth-pan.clientWidth,Math.max(0,world.offsetWidth*x/100-pan.clientWidth/2))
   if(!snap&&!reduce&&pan.scrollTo)pan.scrollTo({left,behavior:'smooth'})
   else pan.scrollLeft=left
 }
 function adjust(){
   if(abandoned)return
   const h=room.clientHeight,w=room.clientWidth
   if(!h||!w)return
   // Keep the actor visible over a conversation, and the whole illustration on wide screens.
   const free=slip.hidden?0:slip.offsetHeight+16
   const lift=slip.hidden?0:Math.min(h*.36,Math.max(0,(tracking-97)*h/100+free))
   world.style.translate='0 -'+lift+'px'
   aim(focus,true)
 }
 const observer=window.ResizeObserver?new ResizeObserver(adjust):null
 function paint(){
    attr('night',state.night);attr('dim',state.prefs.dim);attr('rain',rain);attr('bloom',state.garland)
    if(state.night)$('night31').style.backgroundImage='url(art/moon31.webp)'
    const b=$('light30'),label=state.night?'换回日光':'点亮花灯'
    b.innerHTML=state.night?sun31:lantern31;b.title=label;b.setAttribute('aria-label',label)
    $('plant31').hidden=!state.flowers
    $('plant31').style.filter='hue-rotate('+([0,267,52][(state.flowers||1)-1])+'deg)'
    $('ship31').hidden=!state.boat
    $('ground31').hidden=!!state.swept
    $('weather31').innerHTML=rain||Snow23.active?dots31(58):''
    $('weather31').className=rain?'rain31':'snow31'
    $('gift31').innerHTML=state.snack?cakes():''
    $('gift31').style.filter='hue-rotate('+[0,0,65,135][state.snack||0]+'deg)'
    $('jar31').hidden=!state.jar
    const fav=state.kept.at(-1)||''
    const f=friends31.findIndex(x=>fav.startsWith(x.name))
    $('shelf31').innerHTML=f>=0?spiritArt31(f):fav.startsWith('三片')?leaf31:
       fav.startsWith('池上')&&state.boat?sprite31(7):fav.startsWith('茶席')?sprite31(6):
       fav.startsWith('花笺')?sprite31(8):fav?'<span>✧</span>':''
    keep()
 }
 function me(x,y,w=15,k=0){
   const el=place('me31',x,y,w);el.innerHTML=sprite31(k);el.className='person31 pose31-'+k
   tracking=y+w*.48
 }
 const move=(i,x,y,w)=>place('guest31-'+i,x,y,w||[6.2,7.2,8][i])
 function settle(){
    me(34.4,68.5)
    homePos.forEach(([x,y],i)=>move(i,x,y))
    if(state.night)move(0,18,39,4.5)
    if(rain){move(0,18.2,40,4);move(1,68,68,10)}
    if(state.prefs.side==='book')move(1,41,66)
    if(state.prefs.side==='lotus')move(1,66,78)
    if(state.prefs.dim!=null&&state.night)move(0,18,40,state.prefs.dim?3.5:6.3)
    if(state.prefs.wind==='close')move(2,36,54)
    if(state.mood===2)move(1,40,78)
 }
 function guestFocus(i){
   const el=$('guest31-'+i)
   tracking=parseFloat(el.style.top)+4
   const x=parseFloat(el.style.left)
   aim(i===0&&x>40?41:x)
 }
 function clean(){
    session++;clearTimeout(timer);clearTimeout(idle);stopWord21()
    fx.innerHTML='';play.hidden=true;play.innerHTML=''
    attr('still',false);attr('game',false)
    $('resume31').hidden=true;resting=false
    mode='';showHint('')
 }
 function leave(){
    clean();sound.close();observer?.disconnect();abandoned=true
    window.removeEventListener?.('resize',adjust)
    document.removeEventListener?.('visibilitychange',visibility)
    room.close();room.innerHTML=''
    if(location.hash)history.replaceState(null,'',location.pathname+location.search)
 }
 function visibility(){
    if(document.hidden){sound.hush();clearTimeout(idle)}
    else{if(rain)sound.play('rain');idleVisit()}
 }
 function idleVisit(){
   clearTimeout(idle)
   if(quiet()||!slip.hidden||resting||mode||abandoned)return
   idle=setTimeout(()=>{
     if(abandoned||document.hidden||!slip.hidden||mode)return
     const n=floating++%4
     if(n===0){move(2,42,62);fx.innerHTML='<i class="leafgift31">'+leaf31+'</i>'}
     if(n===1){move(2,34,36);move(1,45,72);fx.innerHTML=ripples(44,79)}
     if(n===2){move(1,53,79);move(0,18,40,4);fx.innerHTML=''}
     if(n===3){settle();fx.innerHTML=''}
     idleVisit()
   },18000)
 }
 function closeSlip(){
    slip.hidden=true;slip.innerHTML='';tray.hidden=false;world.style.translate='0 0';attr('dialog',false)
 }
 function free(reset=true){
    const waking=resting&&$('me31').className==='person31 pose31-2'
    clean();closeSlip()
    if(waking&&!reset){
      if(focus<20)me(13,53,12,1)
      else me(34.4,68.5)
    }
    if(reset){settle();aim(39.5)}
    idleVisit()
 }
 function rest(label='起身'){
    closeSlip();clearTimeout(idle);resting=true;mode='rest';attr('still',true)
    $('resume31').hidden=false;$('resume31').textContent=label
    $('resume31').onclick=()=>free(false)
    $('resume31').focus?.({preventScroll:true})
 }
 function later(ms,callback){
    const stamp=session
    clearTimeout(timer)
    timer=setTimeout(()=>{if(stamp===session&&!abandoned)callback()},ms)
 }
 // Only fixed UI strings go into the card. Notes and remembered words are escaped on display.
 function card(title,body,links,back=null,portrait=-1){
    clearTimeout(idle);showHint('')
    slip.innerHTML='<div class="head31">'+(back?'<button id="up31" aria-label="返回上一级">'+Learner.back+'</button>':'')+
     (portrait>=0?spiritArt31(portrait):'')+'<strong>'+title+'</strong><button id="close31" aria-label="收起">×</button></div>'+
     (body?'<div class="body31" aria-live="polite">'+body+'</div>':'')+
     '<div class="links31">'+links.map(([label,action,id],i)=>'<button id="'+(id||('do31-'+i))+'">'+label+'</button>').join('')+'</div>'
    slip.hidden=false;tray.hidden=true;attr('dialog',true)
    $('close31').onclick=()=>free(false)
    if(back)$('up31').onclick=back
    links.forEach(([label,action,id],i)=>$(id||('do31-'+i)).onclick=action)
    slip.scrollTop=0
    if(window.requestAnimationFrame)window.requestAnimationFrame(()=>{if(!abandoned&&!slip.hidden)adjust()})
 }

 function weather(on){
    rain=on;state.rainDay=rain?today:null;paint()
    if(on)sound.play('rain')
    else sound.hush()
 }
 function moods(){
   clean()
   card('今天想怎么待着？',state.mood!=null?'今天选了「'+mood31[state.mood]+'」':'',[
    ...mood31.map((label,i)=>[label,()=>{
       state.mood=i;keep();settle()
       if(i===0){state.night=true;paint();nap(0,true)}
       else if(i===1){move(0,39,61);move(1,40,75);move(2,33,49);talk(0,state.met[0]?9:0)}
       else if(i===2){move(1,41,80);aim(38);rest('起身')}
       else if(i===3){aim(40);weather(true);rest('停雨');$('resume31').onclick=()=>{weather(false);free()}}
       else{aim(39);rest('起身')}
    }]),
    ['先不选',()=>{state.mood=null;keep();free()}]
   ])
 }
 function chooseLine(i){
    if(!state.met[i])return 0
    const order=[]
    if(quiet())order.push(8)
    if(state.mood===0||state.mood===3)order.push([3,6,8][i])
    if(state.mood===1)order.push(9)
    if(!state.visited?.[i]||state.visited[i]!==visitId){
      if((i===0&&state.prefs.dim!=null)||(i===1&&state.boat)||(i===2&&state.garland))order.push(10)
      if(i===1&&state.prefs.rain)order.push(11)
    }
    if(rain)order.push([4,4,3][i])
    if(state.night)order.push([3,2,6][i])
    if(countDay17())order.push([5,3,1][i])
    if(i===0&&state.lastTea===today)order.push(2)
    if(i===1&&state.lastTea===today)order.push(5)
    if(i===2&&resident30())order.push(2,3,4)
    order.push(...[[1,6,8,9],[1,7,6,8],[11,7,4,5,2]][i])
    const last=state.voices[i]||[]
    return order.find(n=>!last.includes(n))??order.find(n=>n!==last[0])
 }
 const visitId=Date.now()
 function talk(i,n,back=null,unseal=false,translate=false){
    clean();mode='talk'
    if(n==null)n=chooseLine(i)
    const first=!state.met[i],f=friends31[i],line=f.lines[n]
    state.met[i] ||= today
    state.visited ||= {};state.visited[i]=visitId
    state.voices[i]=[n,...(state.voices[i]||[]).filter(j=>j!==n)].slice(0,3)
    keep()
    guestFocus(i)
    if(!unseal&&!translate&&!quiet())sound.play(['chime','water','chime'][i])
    const full=level===2||unseal
    const echo=full?line[2]:level===1?line[1]:['ぱちっ','ぽちゃん','さらさら'][i]
    const note=full?(translate?line[3]:''):level?'学会 12 个词，就能听清整句。':'学会 3 个词，就能听清几个音节。'
    card(f.name+(n===0?(first?' · 初见':' · 初见那天'):''),'<p>'+line[0]+'</p><div class="line31"><span lang="ja">'+echo+'</span>'+
      (full?'<button id="read31" aria-label="听日语">'+bell31+'</button>':'')+'</div>'+
      (note?'<small>'+note+'</small>':'')+'<small id="help31"></small>',[
       full?[translate?'隐藏译文':'看译文',()=>talk(i,n,back,true,!translate)]:['借魔法书听一句',()=>talk(i,n,back,true,true)],
       [['摸摸小火','陪它游一会儿','捉叶子'][i],()=>pet(i),i===2?'breeze30':'pet31'],
       ['再听一句',()=>talk(i,null,back)],
       ['相处',()=>bond(i)]
    ],back,i)
    if(full)$('read31').onclick=()=>say(line[2],()=>{
        if($('help31'))$('help31').textContent='这台设备暂时没有可用的日语语音。'
    })
 }
 function pet(i){
    clean()
    if(i===0){
       touched++
       if(touched%3===0){move(0,18,40,4);talk(0,7)}
       else{move(0,38,69);talk(0,touched%3===1?1:8)}
    }else if(i===1){settle();move(1,39,79);talk(1,7);fx.innerHTML=ripples(39,80)}
    else chase('leaf')
 }
 function bond(i){
    const prefs=[
      [['灯火小一点','灯火亮一点'],['dim',true,false],[11,10]],
      [['待在书边','待在荷花旁'],['side','book','lotus'],[3,1]],
      [['在我身旁','在树上玩'],['wind','close','tree'],[8,5]]
    ][i]
    const [name,a,b]=prefs[1],choice=state.prefs[name]
    card('和'+friends31[i].name+'相处',choice!=null?'记住了，你上次选了「'+prefs[0][choice===a?0:1]+'」。':'告诉它你的偏好，下次回家它还会记得。',[
       ...prefs[0].map((label,j)=>[label,()=>{
          state.prefs[name]=j?b:a
          if(i===0)state.night=true
          paint();settle();talk(i,prefs[2][j])
       }]),
       ['初见那天',()=>talk(i,0,()=>bond(i))],
       [i===2&&!resident30()?'邀请入住':'精灵手记',()=>{leave();catalogUp22='home()';spirit30(2,i)},'stay30']
    ],()=>talk(i,state.voices[i]?.[0]||0),i)
 }
 function ripples(x,y){return '<div class="wave31" style="left:'+x+'%;top:'+y+'%"><i></i><i></i><i></i></div>'}
 function steam(){return '<div class="steam31"><i></i><i></i><i></i></div>'}
 function cakes(){return '<div class="cakes31"><i></i><i></i><i></i></div>'}
 function map(){
    clean();settle()
    card('栖灵居','',places31.map(([name],i)=>[name,()=>area(i),'zone31-'+i]).concat([['静静待着',()=>rest()]]))
 }
 function area(i){
    clean();scene=i;mode='place';settle()
    const [name,x,y,items]=places31[i]
    aim(x);tracking=y+7
    const acts=[bay,pond,bed,library,yard,tea,roof]
    const links=items.split(' ').map((s,k)=>[i===4&&k===2&&rain?'收雨':s,()=>{clean();acts[i](k)},i===5&&k===1?'tea30':'act31-'+i+'-'+k])
    card(name,'',links,map)
 }
 function done(msg,x,body='',extra=[]){
    mode='action'
    if(x!=null)aim(x)
    card(places31[scene][0],'<p>'+msg+'</p>'+body,[...extra,['待一会儿',()=>rest()],['再逛逛',map]],()=>area(scene))
 }
 function bay(k){
   if(k===0){
      move(1,46,71);move(2,42,57)
      read(false)
   }else if(k===1){
      me(34,72,15,2);aim(38);rest('起身')
   }else{
      me(35,72,15);move(1,40,79,8);aim(38)
      fx.innerHTML=ripples(38,80)+'<div class="feet31"><i></i><i></i></div>'
      sound.play('water');rest('收回脚')
   }
 }
 function read(old){
    const words=learned17().sort((a,b)=>(log17(a.id).first||0)-(log17(b.id).first||0))
    if(!old)words.reverse()
    const pages=words.length?words:[
      {jp:'木漏れ日',y:'こもれび',cn:'透过枝叶洒下的阳光',ex:'木漏れ日が本の上で揺れている。',tr:'透过树叶的日光在书上摇晃。'},
      {jp:'水面',y:'みなも',cn:'水面',ex:'水面に月が映っている。',tr:'月亮映在水面上。'},
      {jp:'昼寝',y:'ひるね',cn:'午睡',ex:'猫と一緒に昼寝をした。',tr:'和猫一起睡了个午觉。'}
    ]
    const idx=pageIndex%pages.length,w=pages[idx]
    const text=old&&state.met[0]?'书里夹着一片烘干的叶子。':''
    const actions=[['听读音',()=>say(w.y,()=>showHint('可以看词旁的假名。'))]]
    if(pages.length>1)actions.push(['翻一页',()=>{pageIndex++;read(old)}])
    actions.push(['翻开词书',leave])
    if(old)actions.push(['初见的声音',memories])
    card((words.length?(old?'旧书':'最近学过'):'庭院小笺')+' · '+(idx+1)+' / '+pages.length,
      '<div class="line31" lang="ja">'+escape17(w.jp)+'<small>'+escape17(w.y)+'</small></div>'+escape17(w.cn)+
      (w.ex?'<p lang="ja">'+escape17(w.ex)+'</p><small>'+escape17(w.tr||'')+'</small>':'')+'<small>'+text+'</small>',
      actions,()=>area(old?3:0))
 }
 function pond(k){
    me(54,55,10);move(1,69,67,9)
    if(k===0){splash();return}
    if(k===1){
       state.fed=today;keep();sound.play('water')
       fx.innerHTML=ripples(75,73)+ripples(81,70)+'<div class="food31">'+dots31(14)+'</div>'
       aim(76);rest('喂好了')
    }else if(k===2){
       const release=()=>{
         const value=$('wish31').value.trim().slice(0,36)
         state.boat={date:today,note:value};paint()
         move(1,75,67,9);sound.play('water')
         fx.innerHTML=ripples(70,64)
         $('ship31').animate?.(reduce?[]:[{transform:'translate(-78%,12%)'},{transform:'translate(0,0)'}],{duration:1700})
         aim(70);rest('送它远去')
       }
       card('一只纸船',(state.boat?'<p>'+(state.boat.note?'上次写的是「'+escape17(state.boat.note)+'」':'上次放的小船还在桥边。')+'</p>':'')+
        '<input id="wish31" autocomplete="off" placeholder="写下几个字，也可以留白" maxlength="36" aria-label="纸船上的话">'+
        '<small>只保留最近一只船，留在本机档案里。</small>',[['放进池里',release],...(state.boat?[['收回小船',()=>{delete state.boat;state.kept=state.kept.filter(s=>s!=='池上的纸船');paint();area(1)}]]:[])],()=>area(1))
    }else{
       aim(72);fx.innerHTML=ripples(69,66);sound.play('water')
       rest('看够了')
       const swim=()=>{if(!resting)return;move(1,66+Math.random()*12,63+Math.random()*14,10);later(2200,swim)}
       later(1800,swim)
    }
 }
 function splash(){
   aim(73);sound.play('water');fx.innerHTML=ripples(71,70);rest('收手')
   mode='splash';showHint('轻点水面，水灵会追着涟漪游。')
 }
 function bed(k){
   if(k===0)nap(-1,false)
   else if(k===1)nap(-1,true)
   else card('想抱着谁睡？','',friends31.map((f,i)=>[spiritArt31(i)+f.name,()=>nap(i,true)]),()=>area(2))
 }
 function nap(i,sleep){
    me(12.4,43.4,14.1,2);aim(14)
    if(i>=0)move(i,13.7,44.1,4.6)
    else if(state.night)move(0,16,43,4)
    if(sleep)fx.innerHTML='<span class="zzz31">z ᶻ</span>'
    rest(sleep?'睡醒了':'掀开被子')
 }
 function library(k){
    if(k===0){
       let rung=0
       function climb(){
          me(69-rung*1.15,40-rung*8,9,1)
          if(rung<3)card('藏书阁',['梯子轻轻晃了晃。','看见了荷叶背面的小水滴。','碰到了最高一层的书脊。'][rung],
          [['再上一阶',()=>{rung++;climb()}],['下来',()=>area(3)]],()=>area(3))
          else{move(2,70,16);done('从这里能看到云海那一头的小塔。',74,'',[['翻旧书',()=>read(true)]])}
       }
       climb()
    }else if(k===1){me(73,29,9);read(true)}
    else memories()
 }
 function memories(){
    const objects=[
     ...friends31.map((f,i)=>state.met[i]&&[f.name+'的初语',()=>talk(i,0,memories)]),
     state.garland&&['三片叶子',()=>chase('leaf')],
     state.boat&&['池上的纸船',()=>{area(1);pond(2)}],
     state.teas&&['茶席 · '+state.teas+' 天',()=>area(5)],
     state.flowers&&['花笺',()=>area(4)],
     state.stars.length&&['星光 · '+state.stars.length+' 夜',()=>area(6)],
     state.jar&&['萤火瓶',()=>{scene=4;yard(3)}]
    ].filter(Boolean)
    const ordered=objects.sort((a,b)=>state.kept.indexOf(b[0].split(' · ')[0])-state.kept.indexOf(a[0].split(' · ')[0]))
    const links=ordered.map(([label,act],i)=>[(i===0?'✧ ':'')+label,()=>card(label,'把喜欢的收藏放到最前面。',[
       ['放在最前面',()=>{const key=label.split(' · ')[0];state.kept=state.kept.filter(x=>x!==key);state.kept.push(key);paint();memories()}],
       ['打开',act]
    ],memories)])
    if(!links.length)links.push(['去找小火',()=>talk(0)])
    card('整理收藏',objects.length?'最前面的一件会留在书架上。':'先听一听小火的第一句话吧。',links,()=>area(3))
 }

 function yard(k){
    me(40,49,11,1);aim(41)
    if(k===0){
       card('想在树下种什么颜色？','',['浅绯','藤紫','淡金'].map((s,j)=>[s,()=>{
          state.flowers=j+1;paint();sound.play('chime')
          $('plant31').animate?.(reduce?[]:[{scale:.25,opacity:0},{scale:1,opacity:1}],{duration:900})
          rest('种好了')
       }]),()=>area(4))
    }else if(k===1){
       closeSlip();state.swept=false;paint()
       $('ground31').animate?.(reduce?[]:[{transform:'translateX(0)'},{transform:'translateX(-9%)',opacity:0}],{duration:850})
       state.swept=true;keep();later(840,()=>{paint();done('扫过的石板，露出了叶脉一样的细纹。',39)})
    }else if(k===2){
       weather(!rain);state.prefs.rain=rain;keep();settle();aim(39)
       if(rain){move(1,45,76);rest('停雨');$('resume31').onclick=()=>{weather(false);free()}}
       else free()
    }else if(state.jar){
       card('萤火瓶','瓶盖上停着三点微光。',[
         ['打开瓶盖',()=>{state.jar=false;state.kept=state.kept.filter(s=>s!=='萤火瓶');state.garland=true;paint();rest('回去')}],
         ['留着照明',()=>free(false)]
       ],()=>area(4))
    }else chase('firefly')
 }
 function chase(kind){
    clean();closeSlip();mode='game';attr('game',true);play.hidden=false
    const fire=kind==='firefly'
    if(fire){state.night=true;paint()}
    let count=0
    const pts=[[28,30],[69,47],[42,64],[54,25],[35,50]]
    let idx=Math.floor(Math.random()*5)
    function next(){
       if(count===3){
          clean()
          if(fire)state.jar=true
          else state.garland=true
          paint();Learner.ping();scene=4
          done(fire?'三只萤火虫在瓶子里亮了起来。':'三片叶子，换来一院萤火。薄荷铃记住你啦。',40,'',
            fire?[['放回院里',()=>{state.jar=false;state.kept=state.kept.filter(s=>s!=='萤火瓶');state.garland=true;paint();rest()}]]:[['再玩一次',()=>chase(kind)]])
          return
       }
       const [x,y]=pts[idx++%5]
       play.innerHTML='<button id="target31" style="left:'+x+'%;top:'+y+'%" aria-label="接住'+(fire?'萤火虫':'叶子')+'">'+(fire?'<i></i>':leaf31)+'</button>'+
         '<button id="pause31">'+(fire?'捕萤火虫':'捉叶子')+'　'+count+' / 3　×</button>'
       $('target31').onclick=()=>{count++;sound.play('tick');next()}
       $('target31').focus?.({preventScroll:true})
       $('pause31').onclick=()=>free(false)
    }
    next()
 }
 function tea(k){
    aim(20);me(14,55.3,11.5);move(0,24,53,5)
    if(k===0){
       closeSlip();fx.innerHTML=steam();sound.play('water');state.kettle=true;keep()
       later(1500,()=>{sound.play('chime');done('水开了。小火把自己调成了小小的一簇。',20,'',[['泡茶',()=>tea(1)]])})
    }else if(k===1){
       const first=state.lastTea!==day25()
       if(first){state.lastTea=day25();state.teas=(state.teas||0)+1}
       state.kettle=false;keep();sound.play('water')
       fx.innerHTML=steam();move(1,22,58,5)
       done(first?'薄荷茶泡好了。一起喝茶的第 '+state.teas+' 天。':'杯子还热着。水灵正趴在杯子边上。',20,'',[
          ['做点心',()=>tea(2)],['招待精灵',()=>tea(3)]])
    }else if(k===2){
       card('茶点','',['樱花团子','桂花糕','青团'].map((s,j)=>[s,()=>{
          state.snack=j+1;paint();sound.play('tick')
          done(s+'装好盘了。',20,'',[['招待精灵',()=>tea(3)]])
       }]),()=>area(5))
    }else{
       card('请谁来喝茶？','',friends31.map((f,i)=>[spiritArt31(i)+f.name,()=>{
          state.invited=i;keep();move(i,23,56);talk(i,state.met[i]?[2,5,11][i]:0,()=>area(5));fx.innerHTML=steam()
       }]),()=>area(5))
    }
 }
 function roof(k){
    weather(false);state.night=k!==0;paint()
    me(76,6.4,7.6);aim(84);move(2,81,11,6)
    if(!k)fx.innerHTML='<div class="sun31"></div>'
    rest(k===2?'下屋顶':'下楼')
    $('resume31').onclick=()=>free()
    if(k===2){
       function shooting(){
          if(!resting)return
          fx.innerHTML='<div class="meteor31"></div>'
          if(!state.stars.includes(today)){state.stars.push(today);keep()}
          sound.play('chime')
          later(4700,()=>{fx.innerHTML='';later(1300,shooting)})
       }
       later(1650,shooting)
    }
 }
 // Closing a sheet is distinct from leaving home. Neither clears the learner's journal.
 room.oncancel=e=>{
    e.preventDefault()
    if(resting)return $('resume31').onclick()
    if(!slip.hidden||mode)return free(false)
    leave()
 }
 $('return30').onclick=$('page30').onclick=leave
 $('atlas30').onclick=()=>{leave();catalog(0,'home()')}
 $('map31').onclick=map;$('mood31').onclick=moods
 $('light30').onclick=()=>{
    state.night=!state.night;paint();sound.play('chime')
    if(slip.hidden)settle()
    if(!quiet()&&slip.hidden)showHint(state.night?'灯亮了，池里也多了一轮月。':'云海又亮起来了。')
 }
 places31.forEach((p,i)=>$('where31-'+i).onclick=()=>area(i))
 friends31.forEach((f,i)=>{$('call31-'+i).onclick=$('guest31-'+i).onclick=()=>talk(i)})
 world.onclick=e=>{
   if(mode==='splash'){
     const r=world.getBoundingClientRect(),x=(e.clientX-r.left)*100/r.width,y=(e.clientY-r.top)*100/r.height
     if(y<62||x<56)return
     move(1,x,y);fx.innerHTML=ripples(x,y);sound.play('water')
   }else if(!slip.hidden)free(false)
 }
 if(!room.open)room.showModal()
 observer?.observe(room);observer?.observe(slip)
 window.addEventListener('resize',adjust)
 document.addEventListener?.('visibilitychange',visibility)
 if(state.mood===3&&state.rainDay===today)rain=true
 paint();settle();aim(focus,true)
 if(friend>=0){talk(friend);return}
 if(!quiet()){
   const soft=state.invited!=null?friends31[state.invited].name+'把上次的茶杯留给了你。':state.prefs.dim!=null?'小火还记得你喜欢的灯光。':state.boat?'上次放的小船，停在桥边。':resident30()?'薄荷铃在树上，给你留了一片叶子。':'点点精灵，或从「逛逛」去院子里走走。'
   showHint(soft,4300)
 }
 idleVisit()
}

