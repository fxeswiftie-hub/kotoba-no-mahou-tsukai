// Images are requested only inside the room or the illustrated collection.
function kiGroup30(){return rootGroups22.find(g=>g.key==='気')}
function resident30(){
 const g=kiGroup30()
 return !!g && lit22(g)===g.items.length
}
function kiTile30(full=false){
 return btn('<img width="56" height="56" src="art/ki30.webp" alt=""><small>'+(full?'気 · 薄荷铃　'+(resident30()?'已入住':'来访中')+'　›':'02　薄荷铃')+'</small>',full?'spirit30(1)':'spirit30()',full?'kin30':'ki30')
}
function spirit30(from=0){
 const group=kiGroup30(),met=resident30()
 const origin=from===2?'home()':from===1?'backRoot22()':'catalog(0,catalogUp22)'
 show(archiveHeader22(false)+'<section class="spirit30"><small>单词精灵　/　No. 002</small>'+
 '<div class="wind30"><img src="art/ki30.webp" alt="奶白色的小气灵，耳尖长着薄荷叶，身后拖着一缕彩虹色的风。"></div>'+
 '<h2>薄荷铃</h2><div>気　·　'+(met?'已入住栖灵居':'来访的气灵')+'</div>'+
 '<p>风吹过耳尖时，脖子上的小铃铛才响。她听得见空气里的水汽，也听得见你没说出口的心情。</p>'+
 '<small>'+(met?'「気」已点亮，薄荷铃会留在你身边。':'学会「気」字组，让她住进小屋。')+'</small></section>'+
 btn('「気」字组　'+lit22(group)+' / '+group.items.length+'　›','visitKi30('+from+')',met?'':'primary')+
 btn('回到栖灵居','home()',met?'primary':''),origin)
}
function visitKi30(from){
 catalogUp22=from===2?'home()':from===1?'close17()':'catalog(0)'
 openRoot22(rootGroups22.indexOf(kiGroup30()))
}
function enterRoom30(){
 const room=$('haven30')
 const state=json17('room30',{})
 const resident=resident30()
 panel.close()
 if(reader.open)reader.close()
 stopWord21()
 room.innerHTML='<div class="loft30">'+
 '<picture><source media="(max-aspect-ratio:4/5)" srcset="art/room30.webp"><img class="paint30" src="art/home30.webp" alt="栖灵居里，小魔法使坐在月洞窗下，面前的魔法书正发着光。"></picture>'+
 '<div class="glow30"></div><div class="dust30" aria-hidden="true">'+Array.from({length:14},(_,i)=>'<i style="left:'+(5+i*37%90)+'%;top:'+(12+i*11%69)+'%;animation-delay:-'+i*.6+'s"></i>').join('')+'</div>'+
 '<button id="return30" class="pearl30">'+Learner.back+'回到词书</button>'+
 '<button id="atlas30" class="pearl30">精灵图鉴</button>'+
 '<button id="light30" aria-label="点亮花灯" title="点亮花灯"><b>✧</b></button>'+
 '<button id="tea30" aria-label="泡茶" title="泡茶"><b>✧</b></button>'+
 '<button id="page30" aria-label="翻开词书"><span>翻开词书</span></button>'+
 '<button id="play30" aria-label="和薄荷铃玩"><img src="art/ki30.webp" alt=""></button>'+
 '<div class="whisper30"><p id="words30" role="status"></p><div><button id="breeze30">捉叶子</button><button id="stay30">'+(resident?'气灵手记':'邀请入住')+'</button></div></div>'+
 '</div>'
 const loft=room.querySelector('.loft30')
 const speak=t=>$('words30').textContent=t
 function keep(){
   try{vault.room30=JSON.stringify(state)}catch{speak('本次变化只保留到离开小屋。')}
 }
 function leave(){
   room.close()
   room.innerHTML=''
   if(location.hash)history.replaceState(null,'',location.pathname+location.search)
 }
 room.oncancel=e=>{e.preventDefault();leave()}
 $('return30').onclick=$('page30').onclick=leave
 $('atlas30').onclick=()=>{leave();catalog(0,'home()')}
 $('stay30').onclick=()=>{leave();catalogUp22='home()';spirit30(2)}
 const lighting=()=>{
   loft.setAttribute('data-night',state.night?'yes':'no')
   const label=state.night?'换回日光':'点亮花灯'
   $('light30').setAttribute('aria-label',label)
   $('light30').title=label
 }
 lighting()
 $('light30').onclick=()=>{
   state.night=!state.night;lighting()
   speak(state.night?'灯亮了。今晚，风也有了颜色。':'推开窗，云海又亮起来了。')
   keep()
 }
 $('tea30').onclick=()=>{
   const today=day25(),first=state.lastTea!==today
   if(first){state.lastTea=today;state.teas=(state.teas||0)+1}
   speak(first?'薄荷茶泡好了。一起喝茶的第 '+state.teas+' 天。':'杯子还暖着呢，再坐一会儿吧。')
   keep()
 }
 let line=0
 $('play30').onclick=()=>{
   if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
    $('play30').animate?.([{transform:'rotate(0)'},{transform:'translateY(-13%) rotate(-12deg)'},{transform:'rotate(8deg)'},{transform:'rotate(0)'}],{duration:580})
   speak(['「気分」是心情。今天的你，心情好吗？','「湿気」是潮气。我的尾巴都卷起来了。','「気温」是气温。今天的风暖暖的。'][line++%3])
 }
 const spots=[[33,27],[64,36],[46,20],[41,43],[57,30]]
 let turn=0,offset=0
 const chase=()=>{
   const leaf=$('leaf30')
   if(turn===3){
     leaf?.remove()
     $('breeze30').textContent='再玩一次'
     state.garland=true;loft.setAttribute('data-bloom','yes')
     speak('三片叶子，换一窗萤火。薄荷铃记住你啦！')
     Learner.ping();keep()
     return
   }
   const b=leaf||document.createElement('button')
   b.id='leaf30';b.setAttribute('aria-label','接住第 '+(turn+1)+' 片叶子')
   b.innerHTML='<svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke-linecap="round"><path d="M8 34C2 12 28 16 36 5Q40 37 8 34Z" fill="#9edf98" stroke="#fff" stroke-width="4"/><path d="M5 39Q15 28 29 18M18 27l2-6M18 27l9-1" stroke="#467566" stroke-width="2"/></svg>'
   const [x,y]=spots[(offset+turn*2)%spots.length]
   b.style.left=x+'%';b.style.top=y+'%'
   b.onclick=()=>{turn++;chase()}
   if(!leaf)loft.append(b)
   b.focus?.({preventScroll:true})
   speak('点一点窗上的薄荷叶　'+turn+' / 3')
 }
 $('breeze30').onclick=()=>{
   if($('leaf30')){
     $('leaf30').remove();$('breeze30').textContent='捉叶子';speak('风把叶子送回了树梢。');return
   }
   $('breeze30').textContent='休息一下';turn=0;offset=Math.floor(Math.random()*spots.length);chase()
 }
 loft.setAttribute('data-bloom',state.garland?'yes':'no')
 speak(resident?'欢迎回家。薄荷铃在窗边等你。':'栖灵居 · 有只小气灵随风来做客。')
 if(!room.open)room.showModal()
}
;(()=>{
 const card=$('dailyPhone25')
 let start
 card.addEventListener?.('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 card.addEventListener?.('touchcancel',()=>start=null)
 card.addEventListener?.('touchend',e=>{
   const t=e.changedTouches[0],s=start;start=null
   if(!s||!t||e.touches.length)return
   const dx=t.clientX-s.clientX
   if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(t.clientY-s.clientY)){
     if(e.cancelable)e.preventDefault()
     setWord25(word25+(dx<0?1:-1))
   }
 },{passive:false})
})()

