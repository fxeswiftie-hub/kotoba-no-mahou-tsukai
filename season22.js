// The seasonal spread is independent of the active course and the review queue.
const topic22='「帰省」是回老家探亲，「ラッシュ」指人流高峰。'
const dates22='中国的返乡潮多在农历春节前。日本人过公历新年，多在 12 月底返乡。'
const ice23='<svg viewBox="0 0 32 32" aria-hidden="true" stroke="#698abb" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">'+[0,60,120,180,240,300].map(a=>'<path transform="rotate('+a+' 16 16)" d="M16 16V2M11 6L16 10L21 6"/>').join('')+'<circle cx="16" cy="16" r="3" fill="#bde5fa"/></svg>'
const garden22='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 24Q15 15 26 14M14 18C9 10 15 4 27 5Q28 19 14 18M12 20Q4 20 5 10Q14 10 12 20" fill="#bde3db" stroke="#568e8b" stroke-width="1.65" stroke-linecap="round"/><path d="M13 19L22 10" stroke="#568e8b" stroke-width="1.2"/></svg>'
let winter22=false
function switchSeason22(value,persist=false){
 winter22=value
 const scene=$('scene')
 Snow23.apply(value,persist)
 scene.setAttribute('aria-label',value?'云上词书，雪雪雪，每日一词 帰省ラッシュ，返乡潮':'云上词书，今日一词 とぶ，飞翔')
 const label=value?'云上花园':'雪雪雪'
 for(const id of ['season22','mobileSeason22']){
   const b=$(id)
   b.innerHTML=(value?garden22:ice23)+'<span>'+label+'</span>'
   b.setAttribute('aria-label','切换到'+label)
   b.title=value?'换个心情 · 云上花园':'元旦限定 · 雪雪雪'
 }
 if(!persist)return
 if(['#newyear','#garden','#snow'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search)
 try{vault.homeTheme22=value?'winter':'garden'}catch{
   const n=$('toast');n.textContent='本次已切换，浏览器未能保存主题。'
   setTimeout(()=>n.textContent='',3200)
 }
}
function bootSeason22(){
 switchSeason22(Snow23.active)
}
function winterTopic22(){
 show(header17('帰省ラッシュ','每日一词　/　雪雪雪')+
  '<div class="train22" role="img" aria-label="雪天的新干线站台上，旅客带着行李准备回家"></div>'+
  '<div class="gloss22"><h3>返乡潮</h3><p>'+topic22+'</p><p>假期一到，大家都赶着回家，就形成了返乡潮。</p><p>'+dates22+'</p></div>'+btn('雪雪雪　·　试一题','warmup23()','primary'))
}

// Only Sino-Japanese headwords in our own N3 collection count, once per kanji per headword.
function roots22(pool){
 const map=new Map()
 for(const w of pool){
   if(w.book!=='n'||w.origin!=='汉语词')continue
   for(const key of new Set(han(w))){
     if(!map.has(key))map.set(key,new Map())
     const group=map.get(key)
     if(!group.has(w.jp))group.set(w.jp,w)
   }
 }
 return [...map].filter(([,v])=>v.size>=3)
   .map(([key,v])=>({key,items:[...v.values()]}))
   .sort((a,b)=>b.items.length-a.items.length)
}
const notes22={
 意:['心里的想法','说出自己的想法是「意見」，赞同别人的想法是「同意」。把心思放在某件事上，就是「注意」。'],
 用:['用来做什么','用一件工具可说「道具を使用する」。借助某种服务时常说「サービスを利用する」。'],
 出:['从里面到外面','「出勤」是去上班，「出張」是出差。换成货物和钱，就能联想到「輸出」和「支出」。'],
 予:['提前一步','提前订好位置是「予約」，提前排好的日程是「予定」。预先猜结果用「予想」。'],
 休:['暂时停下来','课间歇一会儿是「休憩」，休一段假是「休暇」。老师临时停课则叫「休講」。'],
 合:['合在一起','人聚在一起是「集合」，达到标准是「合格」。留意「具合」的读音，要把整个词一起记。'],
 感:['心里有了反应','被故事打动是「感動」，说出自己的感受是「感想」，想谢谢对方用「感謝」。'],
 記:['把事情留下来','每天写的「日記」是「記録」的一种。为了记住特别的日子，还会拍「記念写真」。'],
 表:['外在与表达','看得见的外层是「表面」，书的封面是「表紙」。把成果公开讲出来则用「発表」。'],
 事:['一件事','有事情要办说「用事がある」，回应别人用「返事」，把事情写成报道是「記事」。'],
 気:['空气与感受','空气的温度是「気温」，空气中的潮气是「湿気」。说到人的状态，就有「気分」。'],
 心:['心放在哪里','放下心来是「安心」。对某事有兴趣用「関心」，佩服别人用同音的「感心」。'],
 実:['落到实际','真正的本事叫「実力」，亲手做实验叫「実験」，把计划付诸行动叫「実行」。'],
 解:['把问题解开','把道理讲明白用「解説」，把问题处理好用「解決」。答对时就会听到「正解」。'],
 会:['大家聚在一起','开的是「会議」，地点是「会場」。加入团体要交的费用叫「会費」。'],
 通:['连接两端','每天去上学是「通学」，去上班是「通勤」。帮两种语言互通的口译叫「通訳」。']
}
let family22=0,catalogUp22='close17()',cameFromGrid22=false
function catalog(v=0,up='close17()'){
 lookup15=null;practice17=null;catalogUp22=up
 if(v===1){
   let previous;try{previous=vault.lastMagic22}catch{}
   const i=rootGroups22.findIndex(g=>g.key===previous)
   return openRoot22(i<0?0:i,false)
 }
 const met=!!lionKnown()
 show(archiveHeader22(false)+
 '<div class="archive15"><div class="foil15"><small>精霊　 /　 No. 001</small><div class="halo15"><span class="cub"></span></div><h2>小麦狮</h2><small>ライオン　·　'+(met?'已相遇':'精灵预览')+'</small><p>'+(met?'翻开词书时，我就在你身边。':'记住第一个单词，与它相遇。')+'</p></div>'+
 '<div class="slots15">'+['02','03','04'].map(n=>'<div>✧<small>'+n+'</small></div>').join('')+'</div></div>'+btn('翻开词书　›','book(4)'),up)
}
function archiveHeader22(isMagic){
 return header17('图鉴')+'<div class="booknav archiveTabs22">'+['单词精灵','我的魔法'].map((t,i)=>btn(t,'catalog('+i+',catalogUp22)',i===+isMagic?'selected':'')).join('')+'</div>'
}
function lit22(g){return g.items.filter(w=>log17(w.id).learned).length}
function ring22(g){
 const n=g.items.length
 return '<div class="amulet22" aria-hidden="true"><svg viewBox="0 0 124 124"><circle cx="62" cy="62" r="53"/><circle cx="62" cy="62" r="46" stroke-dasharray="1 4"/>'+
   g.items.map((w,i)=>'<g transform="rotate('+360*i/n+' 62 62)"><path class="'+(log17(w.id).learned?'shine22':'')+'" d="M62 1Q63 8 69 9Q63 10 62 18Q61 10 55 9Q61 8 62 1Z"/></g>').join('')+
  '</svg><b lang="ja">'+g.key+'</b></div>'
}
function allRoots22(){
 const list=rootGroups22
 const done=list.filter(g=>lit22(g)===g.items.length).length
 show(archiveHeader22(true)+'<section class="roots22"><div class="familyHead22"><b>N3 汉字魔法</b><small>已点亮 '+done+' / '+list.length+'</small></div>'+
 '<div class="matrix22">'+list.map((g,i)=>{
   const n=lit22(g)
   return btn('<b lang="ja">'+g.key+'</b><small>'+n+' / '+g.items.length+'</small>','openRoot22('+i+',true)','tile22'+(n===g.items.length?' lit22':''))
 }).join('')+'</div><p class="expl22">按本词库中含有该字的 N3 汉语词数量排列，收录至少出现在 3 个词里的字。学会同一组的全部词，就能点亮这枚魔法。</p></section>',catalogUp22)
}
function openRoot22(index,grid=false){
 const groups=rootGroups22
 if(!groups.length)return show(archiveHeader22(true)+'<p>还没有可收集的汉字。</p>',catalogUp22)
 family22=(index+groups.length)%groups.length;cameFromGrid22=grid
 const g=groups[family22],n=lit22(g),k=g.items.length
 try{vault.lastMagic22=g.key}catch{}
 const [name,note]=notes22[g.key]||['同字联想','比较这个字在不同单词里的读音和含义。']
 const readings=[...new Set(g.items.map(w=>reading15(w,g.key)))].join('・')
 const mode=journal.rounds.magic?.[g.key]?'继续本组':n===k?'再练一遍':'学习这组'
 const rows=g.items.map((w,i)=>{
   const learned=!!log17(w.id).learned
   return btn('<i aria-label="'+(learned?'已学':'未学')+'" class="'+(learned?'filled22':'')+'"></i>'+
    '<b lang="ja">'+w.jp.replace(g.key,'<mark>'+g.key+'</mark>')+'</b><span lang="ja">'+w.y+'</span><small>'+w.cn+'</small>','previewRoot22('+i+')','relative22')
 }).join('')
 show(archiveHeader22(true)+'<div class="roots22">'+
 '<div class="familyHead22">'+btn('全部魔法　'+groups.length+' 枚','allRoots22()','all22')+'<small>N3 汉语词　·　'+String(family22+1).padStart(2,'0')+' / '+groups.length+'</small></div>'+
 '<div class="emblem22'+(n===k?' lit22':'')+'">'+
 '<button class="arrow22" aria-label="上一枚" onclick="openRoot22(family22-1,cameFromGrid22)">'+Learner.back+'</button>'+
 ring22(g)+'<div class="caption22"><b>'+name+'</b><span lang="ja">'+readings+'</span><small>'+(n===k?'已点亮':'已学')+'　'+n+' / '+k+'</small></div>'+
 '<button class="arrow22 next22" aria-label="下一枚" onclick="openRoot22(family22+1,cameFromGrid22)">'+Learner.back+'</button></div>'+
 '<p class="memo22">'+note+'</p><div class="wordlist22">'+rows+'</div>'+
 btn(mode+'　·　'+k+' 词','trainRoot22()','primary')+'</div>',grid?'allRoots22()':catalogUp22)
}
function previewRoot22(i){sample19(rootGroups22[family22].items[i].id,true,'root22')}
function backRoot22(){openRoot22(family22,cameFromGrid22)}
function trainRoot22(){
 const g=rootGroups22[family22]
 openRound17('magic',g.key,0,g.items.length,backRoot22,true,false)
}
function nextRoot22(){
 openRoot22(family22+1,cameFromGrid22)
}

// Optional seasonal warm-up. It leaves the active book and unfinished round alone.
function warmup23(){
 switchSeason22(true)
 Snow23.clear();panel.close()
 practice17={preview:true,warm23:true}
 goBack17=close17
 const options=['融化','堆积','滑倒','结冰']
 reader.innerHTML='<div class="paper warm23"><div class="readerTop">'+back17('exit17()')+
 '<span>单词练习</span></div><div class="progress23"><div class="meter" style="width:100%"></div><small>雪雪雪 · 热身</small></div>'+
 '<div class="leafText study17 asking23"><h1 lang="ja">積もる</h1>'+
 '<button class="audio" lang="ja" onclick="say(\'つもる\')">つもる '+icon14('sound')+'</button>'+
 Snow23.view('mail')+'<div id="reply23" aria-live="polite"><div class="opts17">'+options.map((x,i)=>btn(x,'warmAnswer23('+i+',this)','choice17')).join('')+'</div>'+
 '<p class="warmNote23">热身题不计入今日任务</p></div></div><footer><div id="readMsg" role="status"></div></footer></div>'
 if(!reader.open)reader.showModal()
 reader.scrollTop=0
 say('つもる')
}
function warmAnswer23(i,b){
 if(!practice17?.warm23||practice17.answered)return
 practice17.answered=true
 const correct=i===1
 const box=$('reply23')
 box.querySelectorAll('button').forEach(x=>x.disabled=true)
 if(correct){Snow23.flash(b);Learner.ping()}else b.classList.add('miss23')
 const done=()=>{
  if(!reader.open||!practice17?.warm23||box!==$('reply23'))return
  box.innerHTML='<div class="seal23'+(correct?'':' retry23')+'">'+(correct?'✓　堆积':'再记一次　·　堆积')+'</div>'+
  '<div class="jpLine" lang="ja">庭に雪が<mark>積もった</mark>。'+btn(icon14('sound')+'<span class="sr19">朗读例句</span>',"say(\'庭に雪が積もった。\')")+'</div><div class="zh">院子里积了雪。</div>'+
  '<p>「降る」说雪在下，「積もる」说雪落下来，越积越厚。</p>'+
  (correct?'<a class="toGrammar23" href="study.html?v=snow23#snowquiz">下一步　·　雪天文法</a>':btn('再试一次','warmup23()','go'))
  if(correct)Snow23.burst()
 }
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)done()
 else setTimeout(done,correct?185:310)
}
