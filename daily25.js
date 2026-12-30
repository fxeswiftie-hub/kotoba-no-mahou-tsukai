// The cover is a separate, read-only sampler. No course, star or review writes here.
const day25=(now=Date.now())=>new Date(Number(now)+8*3600000).toISOString().slice(0,10)
function slot25(day){
 const scheduled=words25.findIndex(w=>w.date===day)
 if(scheduled>=0)return scheduled
 // Keep New Year expressions and the year-specific headlines out of the off-season mix.
 const pool=words25.map((w,i)=>i).filter(i=>![1,2,5,6,8].includes(i))
 const offset=Math.floor((Date.parse(day+'T00:00Z')-Date.UTC(2027,0,16))/86400000)
 return pool[(offset%pool.length+pool.length)%pool.length]
}
let date25=day25(), word25=slot25(date25)
function refreshDaily25(){
 const next=day25()
 if(next===date25)return
 date25=next
 setWord25(slot25(next))
}
window.addEventListener('focus',refreshDaily25)
window.addEventListener('pageshow',refreshDaily25)
window.setInterval?.(refreshDaily25,60000)
function setWord25(i,focus){
 word25=(i+words25.length)%words25.length
 paintDaily25()
 if(focus)$(focus)?.focus?.({preventScroll:true})
}
function art25(w){
 return '<span role="img" class="ill25" aria-label="'+escape17(w.alt)+'" style="--tile25:url('+ (w.art||'art/daily25.webp') +');--x25:'+(w.pic%3*50)+'%;--y25:'+(Math.floor(w.pic/3)*50)+'%"></span>'
}
function paintDaily25(){
 const w=words25[word25],today=word25===slot25(date25)
 $('scene').setAttribute('aria-label','云上词书，'+(winter22?'雪雪雪':'云上花园')+'，'+w.jp+'，'+w.cn)
 for(const id of ['dailyDesk25','dailyPhone25']){
   const nav=(id2,label,offset)=>'<button id="'+id+id2+'" class="step25 '+id2+'" aria-label="'+label+'" title="'+label+'" onclick="setWord25(word25+'+offset+',\''+id+id2+'\')"><svg width="20" height="24" viewBox="0 0 20 24" fill="none" aria-hidden="true"><path d="m13 5-7 7 7 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
   const label=today?'每日一词':'回到今日'
   $(id).innerHTML='<button class="ribbon25" onclick="'+(today?'dailyDetail25()':'setWord25(slot25(date25))')+'">'+label+'</button>'+
     '<button class="art25" tabindex="-1" aria-label="查看'+escape17(w.jp)+'插画和用法" onclick="dailyDetail25()">'+art25(w)+'</button>'+
     '<div class="copy25"><div class="title25">'+nav('prev25','上一词',-1)+
     '<button class="name25" onclick="dailyDetail25()" lang="ja" style="--length25:'+w.jp.length+'">'+escape17(w.jp)+'</button>'+nav('next25','下一词',1)+'</div>'+
     '<button class="open25" onclick="dailyDetail25()"><span class="meaning25">'+escape17(w.cn)+'</span>'+
     '<span class="rule25" aria-hidden="true"><i></i></span><span class="line25">'+escape17(w.line)+'</span>'+
     '<span class="hook25">'+escape17(w.hook)+'<span aria-hidden="true"> ›</span></span></button></div>'
 }
}
function dailyDetail25(index=word25){
 const w=words25[index],esc=escape17
 const example=([jp,cn,focus])=>'<div class="ex25"><div lang="ja">'+esc(jp).replace(esc(focus),'<mark>'+esc(focus)+'</mark>')+'</div><p>'+esc(cn)+'</p></div>'
 const options=[1,2]
 if(Math.random()<.5)options.reverse()
 const src=w.source?'<a class="src25" target="_blank" rel="noopener noreferrer" href="'+esc(w.source[1])+'">出处　'+esc(w.source[0])+' ↗</a>':''
 const related=w.link?btn('一起看　'+esc(w.link)+'　›','related25('+words25.findIndex(x=>x.jp===w.link)+')','lesson25'):''
 const quiz='<div class="try25"><span>试一句</span> '+esc(w.test[0])+'<div class="answers25">'+options.map(i=>'<button lang="'+(w.choicesLang||'ja')+'" onclick="answerDaily25('+index+','+i+',this)">'+esc(w.test[i])+'</button>').join('')+'</div><div role="status" id="hint25"></div></div>'
 show('<section class="detail25"><header>'+art25(w)+'<div><small>'+esc(w.kind)+'</small><h2 lang="ja">'+esc(w.jp)+'</h2><div lang="ja">'+esc(w.kana)+'</div></div></header>'+
   '<h3>'+esc(w.title)+'</h3><p>'+esc(w.note)+'</p>'+w.examples.map(example).join('')+quiz+related+src+'</section>')
}
function related25(i){
 if(i<0)return
 setWord25(i)
 dailyDetail25(i)
 page.querySelector('.prev17')?.focus?.({preventScroll:true})
}
function answerDaily25(index,i,b){
 const w=words25[index]
 b.classList.add(i===1?'got25':'miss25')
 const box=$('hint25')
 box.textContent=(i===1?'答对了！':'再想想。')+w.test[3]
 if(i===1){
  page.querySelectorAll('.answers25 button').forEach(el=>el.disabled=true)
  Learner.ping()
  celebrate()
 }
 box.scrollIntoView?.({block:'nearest'})
}
