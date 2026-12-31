const fs=require('fs'),vm=require('vm'),assert=require('assert')
// Run with node tests/recall.cjs. This simulates a fresh and a migrated browser with no student data.
process.chdir(require('node:path').resolve(__dirname,'..'))
const storage={getItem(k){return this[k]??null},setItem(k,v){this[k]=String(v)}}
function boot(page='index.html',hash='',search=''){
 const els={}
 function node(id){
   return {id,style:{},value:'',setAttribute(k,v){this[k]=v},querySelector(){return node('')},querySelectorAll(){return []},scrollIntoView(){},append(el){if(el.id)els[el.id]=el},showModal(){this.open=true},close(){this.open=false},getContext(){return new Proxy({createLinearGradient(){return {addColorStop(){}}}},{get(o,k){return o[k]||function(){}}})},toDataURL(){return 'ok'}}
 }
 const document={getElementById:id=>els[id]??=node(id),createElement:()=>node('')}
 const ctx=vm.createContext({assert,console,document,window:{scrollTo(){},addEventListener(){}},localStorage:storage,location:{hash,search},setTimeout(){},clearTimeout(){},history:{replaceState(){}},matchMedia:()=>({matches:false})})
 const run=src=>vm.runInContext(src,ctx)
 for (const [,path,inline] of fs.readFileSync(page,'utf8').matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)) {
   run(path ? fs.readFileSync(path.split('?')[0],'utf8') : inline)
 }
 return run
}
let run=boot()
const auto=`function step(ok=true){
 const s=session17,c=s.queue[0]
 if(s.feedback)return advance17()
 if(!c)throw Error('no current')
 if(c.stage==='see')return reveal17()
 if(!ok)return mark17(-1)
 if(c.type===3){$('spell17').value=map17[c.id].y;return mark17(-2)}
 assert(c.options.length===4)
 mark17(c.options.indexOf(c.id))
}
function finishAuto(){let guard=0;while(reader.open&&guard++<500)step();assert(guard<500)}
`
run(auto+`console.log('words',flat16.length,n3Ids().length,'cloze',cards17.filter(x=>eligible17(x,2)).length)
assert(cards17.every(x=>x.y&&x.cn&&x.jp));assert(cards17.filter(x=>x.ex&&x.book!=='g').every(x=>eligible17(x,2)))
for(const i of n3Ids())assert(!n3Body17(i,true).includes('undefined'))
for(const x of cards17){
 assert(use28[x.id]?.length>=(x.book==='n'?2:1),x.id)
 assert(use28[x.id].every(([s,t,m])=>s.includes(m)&&m&&t&&s!==x.ex),x.id)
 if(x.book!=='g'){
   assert(kana19[x.id]&&!/[一-龥]/.test(kana19[x.id]),x.id)
   assert(x.tr && x.ex && x.blank && x.ex.includes(x.blank),x.id)
   const guess=learnCard19(x,false),detail=learnCard19(x,true)
   assert(!/undefined|NaN/.test(guess+detail),x.id)
   assert(guess.includes('art19')&&guess.includes('<mark>'),x.id)
   assert(detail.includes('hand19')&&detail.includes(x.tr),x.id)
 }
 const s=Rounds.batch([x.id],'exam',1,shuffle)
 for(let m of [0,1,2,4,5]){
  if(!eligible17(x,m))continue
  const c={id:x.id}
  const opts=choices17(s,c,m)
  assert(c.options.length===4&&!opts.includes('undefined'))
 }
}
book(1);shelf17();profile();contents16();lesson16(1);book(2)
daily17(false);assert(session17.ids.length===12)
for(let i=0;i<8;i++)step()
step(false);assert(missed17().length===1);console.log('missed initial test',session17.feedback.id)
`)
run=boot()
run(auto+`daily17(false);assert(session17.feedback);assert(missed17().length===1)
finishAuto()
assert(learned17().length===12);assert(countDay17()===12)
assert(!due17().length);assert(missed17().length===1)
assert(journal.history[0].tries===25)
book(2);assert.equal(journal.history[0].score,11)
daily17(false);assert(!reader.open)
for(let method of [0,1,2,3,4,5]){
 openRound17('learn','n',method,12,close17,false,false)
 finishAuto()
}
assert(learned17('n').length===72)
openRound17('review','all',0,30,close17,false,false)
while(!session17.finalRound)step()
// Make the intentional error on a distinct card even if the random draw contains the first miss.
if(log17(session17.queue.at(-1).id).error!=null)session17.queue.unshift(session17.queue.pop())
while(session17.queue.length>1)step()
step();step(false)
finishAuto()
assert(session17.done.length===30)
assert(missed17().length===2)
openRound17('exam','t:1',0,12,close17,false,false)
step(false);finishAuto()
assert(missed17().length===3)
redo17();finishAuto()
$('topic17').value='both';$('from17').value='learned';$('amount17').value=12
vault.studyN3=JSON.stringify({read:{1:true},errors:{1:0}})
paper17();assert(!paperDraw17.length);assert($('dl17').href==='ok')
paper17(false,true);assert(paperDraw17.length===12);assert(paperDraw17.filter(q=>q.kind==='文法').length===1)
drawSheet17(false);assert($('dl17').href==='ok')
$('from17').value='wrong';paperPool17();assert(paperDraw17.length===4);drawSheet17(true)
let r=log17(missed17()[0].id)
const day=today17()
Rounds.pass(r,day,false);assert(r.error!=null)
Rounds.pass(r,day+1,false);Rounds.pass(r,day+1,false);assert(r.error!=null)
Rounds.pass(r,day+2,false);assert(r.error==null)
console.log('repeated attempts',journal.history[2].tries,'sessions completed',journal.history.length)
`)
storage.kotobaPeople=JSON.stringify([{id:'',name:'first'},{id:'a',name:'second'}]);storage.kotobaActive='a'
run=boot();run("assert(!learned17().length);assert(!Object.keys(grammar17()).length)")
storage.kotobaActive='';run=boot();run("assert(learned17().length>0);assert(journal.history.length>0)")
delete storage.garden17
storage.kotobaGarden=JSON.stringify([0,9,10])
storage.kotobaText1=JSON.stringify({active:true,k:2,status:{'2-0':2,'2-1':1},rounds:{2:{ids:['2-0','2-1','2-3'],at:1}}})
run=boot();run("assert(learned17().length===4);assert(missed17().length===1);daily17(false);assert.equal(session17.ids[0],'2-1')")

run=boot()
run(auto+`
for(const m of [6,7]){
 openRound17('exam','n:-1',m,12,close17,false,false)
 assert.equal(session17.ids.length,12)
 assert(session17.queue[0].options.every(id=>map17[id]))
 if(m===7)assert(session17.queue[0].transcript)
 step(false);finishAuto()
 assert.equal(journal.history[0].score,11)
 assert(page.innerHTML.includes('逐题解析'))
}
console.log('N3 reading and listening passed')
`)

run(`
// A mistake on the last question must give two more independent recalls, even in one-card reviews.
for(const size of [1,2,4,12,30]){
 const ids=Array.from({length:size},(_,i)=>'test'+i)
 const r=Rounds.batch(ids,'review',0,shuffle),log={}
 function attempt(ok){
   const c=r.queue[0]
   Rounds.answer(r,log,ok,shuffle,400);r.feedback=null
   return c.id
 }
 while(!r.finalRound||r.queue.length>1)attempt(true)
 const failed=attempt(false)
 let n=0
 while(r.queue.length){if(attempt(true)===failed)n++;assert(n<=2)}
 assert.equal(n,2)
 assert.equal(new Set(r.done).size,size)
 assert.equal(log[failed].due,401)
 Rounds.pass(log[failed],401,false);assert.equal(log[failed].due,402)
 Rounds.pass(log[failed],402,false);assert.equal(log[failed].due,405)
 Rounds.pass(log[failed],402,false);assert.equal(log[failed].due,405)
}
`)
console.log('All recall checks passed')
const chapter=boot('study.html','#six')
chapter(`
 assert(app.innerHTML.includes('去灯塔的路上'))
 for(let i=48;i<=53;i++){
   guess(i)
   assert(app.innerHTML.includes('road19'))
   assert(app.innerHTML.includes(trip19[i-48].jp)&&app.innerHTML.includes(roadKana19[i-48]))
   reveal(i)
   for(let t=0;t<4;t++){
     lesson(i,t)
     assert(!app.innerHTML.includes('undefined'))
     assert(app.innerHTML.includes(panes19(i)[t]))
   }
   finish(i)
   assert(state.read[i]&&state.memory[i])
 }
 assert(deck.length===6&&label.includes('章末回顾'))
 quick19()
 assert(deck.length===6&&quizUp17()==='coast19()')
 for(const q of deck){
   assert(q.opts.length===4)
   assert(q.stem.includes('<b>（　）</b>'))
   assert(feedbackText(q,D[q.id-1]).includes(q.why.split('　')[0]))
   answer(0);pos++;question()
 }
 quick19();answer(1);assert(deck.length===7&&deck[3].again)
`)
console.log('Chapter 6 tests passed')

run(`
{
 const r=Rounds.batch(['4-1'],'review',0,shuffle),log={}
 r.queue[0].hinted=true
 Rounds.answer(r,log,true,shuffle,1)
 assert(r.feedback.hinted&&r.queue[0].again&&!r.score['4-1']&&!r.wrong['4-1'])
 r.feedback=null;Rounds.answer(r,log,true,shuffle,1)
 assert(r.finalRound&&!log['4-1'].learned)
 r.queue[0].hinted=true
 r.feedback=null;Rounds.answer(r,log,true,shuffle,1)
 assert(!r.done.length&&!log['4-1'].learned)
 r.feedback=null;Rounds.answer(r,log,true,shuffle,1)
 assert(log['4-1'].learned&&!r.queue.length)
}
`)
console.log('Independent recall after a hint passed')

const narration=boot()
narration(`
{
 const plays=[]
 window.Audio=class {
   constructor(src){this.src=src;plays.push(this)}
   play(){this.onplaying()}
   pause(){this.paused=true}
 }
 this.Audio=window.Audio
 sample19('4-1')
 sample19('4-1',true)
 assert(plays[0].paused&&plays[0].src==='voice/rise.mp3')
 assert(plays[1].src==='voice/morning.mp3')
 sample19('n20')
 sample19('n20',true)
 assert(plays[2].paused&&plays[2].src==='voice/rewrite.mp3')
 assert(plays[3].src==='voice/address.mp3')
 exit17();assert(plays[3].paused)
}
`)
chapter(`
{
 let player
 window.Audio=class {
   constructor(src){this.src=src;player=this}
   play(){this.onplaying()}
   pause(){this.paused=true}
 }
 this.Audio=window.Audio
 for(let i=48;i<=53;i++){
   guess(i)
   assert(player.src==='voice/coast'+i+'.mp3')
   coast19();assert(player.paused)
 }
}
`)
console.log('Backup playback and interruption tests passed')

/* The magic collection follows learner records, never a separate XP counter. */
storage.kotobaPeople=JSON.stringify([{id:'winter',name:'one'},{id:'other',name:'two'}])
storage.kotobaActive='winter'
let magic22=boot('index.html','#magic')
magic22(auto+`
assert(panel.open&&page.innerHTML.includes('意見')&&!page.innerHTML.includes('愛'))
assert.equal(rootGroups22[0].key,'意')
assert.equal(rootGroups22.length,16)
assert.equal(rootGroups22[0].items.length,6)
assert.equal(rootGroups22.find(g=>g.key==='出').items.length,5)
assert(!rootGroups22.some(g=>g.items.some(x=>x.book!=='n'||x.origin!=='汉语词')))
const testRoot={book:'n',origin:'汉语词'}
assert.equal(roots22(['意意','意意','意見'].map(jp=>({...testRoot,jp}))).length,0)
for(const [i,g] of rootGroups22.entries()){
 assert(notes22[g.key])
 openRoot22(i,true)
 assert(!page.innerHTML.includes('undefined'))
 assert.equal(up17,'allRoots22()')
 assert.equal(lit22(g),0)
}
allRoots22()
assert.equal((page.innerHTML.match(/class="tile22/g)||[]).length,16)
openRoot22(0,true);previewRoot22(0)
assert(reader.open)
exit17()
assert(panel.open&&page.innerHTML.includes('意見'))
assert.equal(up17,'allRoots22()')
trainRoot22()
assert.equal(session17.kind,'magic')
assert.equal(session17.queue[0].stage,'see')
step();exit17()
assert(page.innerHTML.includes('继续本组'))
document.body=$('body')
switchSeason22(true,true)
assert.equal(document.body['data-season'],'winter')
catalog(2);assert(page.innerHTML.includes('云上花园')&&page.innerHTML.includes('雪雪雪'))
`)
magic22=boot('index.html','#magic')
magic22(auto+`
assert(winter22)
const initial=journal.selected
trainRoot22()
assert(session17.queue[0].open)
finishAuto()
assert.equal(journal.selected,initial)
assert.equal(lit22(rootGroups22[0]),6)
assert.equal(lit22(rootGroups22.find(g=>g.key==='用')),1)
assert.equal(learned17('n').length,6)
assert(page.innerHTML.includes('已点亮'))
nextRoot22();trainRoot22();finishAuto()
assert.equal(learned17('n').length,10)
assert.equal(new Set(known).size,known.length)
assert.equal(lit22(rootGroups22[1]),5)
assert.equal(lit22(rootGroups22[0]),6)
`)
storage.kotobaActive='other'
boot('index.html','#magic')(`assert(!winter22);assert.equal(learned17('n').length,0);assert.equal(family22,0)`)
boot('index.html','#newyear')(`assert(winter22);assert(!vault.homeTheme22);dailyDetail25(6);assert(page.innerHTML.includes('帰省ラッシュ'));history.replaceState=()=>{};switchSeason22(false,true);assert.equal(vault.homeTheme22,'garden')`)
storage.kotobaActive='winter'
boot('index.html','#magic')(`assert.equal(rootGroups22[family22].key,'用');assert(winter22);assert.equal(learned17('n').length,10)`)
console.log('New Year, N3 families, resume and shared progress passed')

storage.kotobaActive='other'
const ice=boot('index.html','#snow')
ice(`
 assert(reader.open&&reader.innerHTML.includes('積もる')&&Snow23.active)
 window.matchMedia=()=>({matches:true})
 const reply=$('reply23')
 warmAnswer23(1, {})
 assert(reply.innerHTML.includes('庭に雪が')&&reply.innerHTML.includes('雪天文法'))
 assert.equal(countDay17(),0)
 assert(!journal.history.length)
 history.replaceState=()=>{}
 exit17()
 switchSeason22(true,true)
 assert.equal(vault.homeTheme22,'winter')
`)
boot('study.html','#quiz5')(`assert(Snow23.active);assert(!app.innerHTML.includes('N3 文法 · '))`)
boot('study.html','#snowquiz')(`
 assert(Snow23.active&&deck.length===3)
 assert(app.innerHTML.includes('雪だるま')&&!app.innerHTML.includes('winterArt23'))
 const test=deck.slice()
 for(const q of test){
  assert(q.opts.length===4&&q.id&&q.custom)
  assert(feedbackText(q,D[q.id-1]).includes('<mark>'+q.opts[0]+'</mark>'))
  answer(0);pos++;question()
  assert.equal(state.attempts[q.id].total,1)
 }
 snowQuiz23();answer(1)
 assert.equal(state.attempts[2].miss,1)
 assert(deck.length===4&&deck[3].again&&deck[3].id===2)
`)
boot()(`
 assert(winter22)
 switchSeason22(false,true)
 assert(!Snow23.active);catalog(2);assert(page.innerHTML.includes('使用中'))
`)
boot('study.html','#quiz5')(`assert(!Snow23.active);assert(!app.innerHTML.includes('N3 文法 · '))`)
console.log('Snow theme, warm-up, N3 feedback, retries and garden restoration passed')
boot('index.html','#skins')(`
 assert(page.innerHTML.includes('场景皮肤')&&page.innerHTML.includes('单词精灵'))
 assert.equal(day25(Date.parse('2026-12-30T15:59:59Z')),'2026-12-30')
 assert.equal(day25(Date.parse('2026-12-30T16:00:00Z')),'2026-12-31')
 assert.equal(slot25('2026-12-30'),0)
 assert.equal(slot25('2026-12-31'),1)
 assert.equal(slot25('2027-01-01'),2)
 const before=JSON.stringify(journal)
 for(const [i,w] of words25.entries()){
   assert.equal(slot25(w.date),i)
   setWord25(i)
   const home=$('dailyDesk25').innerHTML
   assert(home.includes(w.jp)&&home.includes(w.hook)&&home.includes(w.alt))
   assert($('dailyPhone25').innerHTML.includes(w.jp))
   switchSeason22(!winter22,true)
   assert.equal(home,$('dailyDesk25').innerHTML)
   dailyDetail25()
   assert(page.innerHTML.includes(w.kana)&&page.innerHTML.includes(w.test[1]))
   for(const [jp,cn,key] of w.examples)assert(jp.includes(key)&&page.innerHTML.includes(cn))
   const fake={classList:{add(){}}}
   answerDaily25(i,2,fake)
   assert($('hint25').textContent.includes('再想想'))
   answerDaily25(i,1,fake)
   assert($('hint25').textContent.includes('答对'))
 }
 assert.equal(before,JSON.stringify(journal))
 assert.equal(new Set(words25.map(w=>w.date)).size,words25.length)
 assert.equal(new Set(words25.map(w=>(w.art||'')+w.pic)).size,words25.length)
 assert.equal(new Set(Array.from({length:13},(_,i)=>slot25('2027-01-'+(16+i)))).size,13)
 for (const w of words25)if(w.link)assert(words25.some(x=>x.jp===w.link))
`)
boot('index.html','#arashi')(`assert($('dailyDesk25').innerHTML.includes('嵐'));setWord25(word25-1);assert($('dailyDesk25').innerHTML.includes('胸焼け'))`)
console.log('Two skins, eighteen synchronized covers, date boundaries and independent practice passed')
// Keep the curated N2 book independent of legacy numeric indices and N3 mastery.
storage.kotobaPeople=JSON.stringify([{id:'n2-test',name:'test'}])
storage.kotobaActive='n2-test'
run=boot('index.html','#n2')
run(auto+`
assert.equal(all17('b').length,36)
assert.equal(n3Ids().length,120)
assert.equal(new Set(cards17.map(x=>x.id)).size,cards17.length)
assert.equal(new Set(book29.map(x=>x.jp)).size,36)
assert(!book29.some(x=>all17('n').some(y=>y.jp===x.jp)))
assert(book29.every(x=>use28[x.id].length===2&&x.related.length===2&&x.note&&kana19[x.id]))
assert.equal(journal.selected,'t')
assert(page.innerHTML.includes('N2 词库'))
$('filter15').value='出行与变更'
list15();assert($('list15').innerHTML.includes('12 词'))
$('query15').value='のりすごす';list15()
assert($('list15').innerHTML.includes('乗り過ごす'))
inspect15('b01')
assert(reader.innerHTML.includes('乗り遅れる')&&reader.innerHTML.includes('坐过站'))
toggle29($('fav14'),'b01');exit17()
assert.equal($('query15').value,'のりすごす')
pick17('b')
assert.equal(journal.selected,'b')
daily17(false);assert.equal(session17.ids[0],'b01')
assert(session17.ids.every(id=>map17[id].book==='b'))
for(let i=0;i<8;i++)step()
step(false)
`)
run=boot()
run(auto+`
assert.equal(journal.selected,'b')
assert.deepEqual(journal.stars29,['b01'])
daily17(false);assert(session17.feedback)
finishAuto()
assert.equal(learned17('b').length,12)
assert.equal(missed17().length,1)
assert.equal(power16(),12)
assert.equal(known.length,0)
assert.equal(learned17('n').length,0)
$('topic17').value='b';$('amount17').value=12;$('from17').value='learned'
paperPool17();assert.equal(paperDraw17.length,12)
$('from17').value='wrong';paperPool17();assert.equal(paperDraw17.length,1)
openRound17('learn','b',0,12,close17,false,false);assert.equal(session17.ids[0],'b13')
finishAuto();assert.equal(power16(),24)
openRound17('learn','b',0,12,close17,false,false)
assert.equal(session17.ids[0],'b25')
finishAuto();assert.equal(power16(),36)
for(let method=0;method<6;method++){
 openRound17('exam','b:-1',method,5,close17,false,false)
 assert(session17.ids.every(id=>id.startsWith('b')))
 finishAuto()
}
assert.equal(learned17('t').length,0)
assert.equal(learned17('n').length,0)
`)
console.log('N2 preview, related words, favourites, persistence, three groups, exams and A4 passed')

// The new chapter and N3 have overlapping numerical IDs, but independent state.
storage.kotobaPeople=JSON.stringify([{id:'sky',name:'sky'}])
storage.kotobaActive='sky'
run=boot('study.html','#lesson-1','?level=n2&v=30')
run(`
 assert.equal(D.length,10)
 assert.equal(chapters.length,1)
 assert.equal(lessonKey,'studyN2')
 for(const x of D){
    guess(x.id)
    assert(app.innerHTML.includes('art/lesson30.webp'))
    for(let t=0;t<4;t++){
      lesson(x.id,t)
      assert(!/undefined|NaN|同一场雨/.test(app.innerHTML))
      assert(app.innerHTML.includes(x.name))
    }
    for(let m of [0,1,1,2]){
      let q=build(x,m)
      assert.equal(q.opts.length,4)
      assert.equal(new Set(q.opts).size,4)
      assert(!/undefined|NaN/.test(feedbackText(q,x)))
      if(m===0)assert(q.clue.includes('<mark>'))
    }
    finish(x.id)
 }
 assert.equal(deck.length,10)
 assert.equal(count(0),10)
 answer(1);assert.equal(deck.length,11)
 randomSet();assert.equal(deck.length,10)
 directory()
 assert(!app.innerHTML.includes('N3 文法')&&!app.innerHTML.includes('n3words'))
 assert.equal(Object.keys(JSON.parse(vault.studyN2).read).length,10)
`)
boot('study.html')("assert.equal(D.length,110);assert.equal(count(0),0)")
run=boot('index.html','#levels')
run(auto+`
 assert(page.innerHTML.includes('N2 中高级')&&page.innerHTML.includes('10 / 10'))
 assert(!resident30());catalog();assert(page.innerHTML.includes('薄荷铃'))
 spirit30();visitKi30(0);assert.equal(rootGroups22[family22].key,'気')
 assert.equal(kiGroup30().items.length,3)
 trainRoot22();finishAuto();assert(resident30())
 home();assert($('haven30').open);assert($('haven30').innerHTML.includes('art/court31.webp'))
 $('light30').onclick();assert(json17('room30',{}).night)
 $('map31').onclick();$('zone31-5').onclick();$('tea30').onclick();$('up31').onclick();$('tea30').onclick();assert.equal(json17('room30',{}).teas,1)
 $('page30').onclick();assert(!$('haven30').open)
`)
boot()("assert(resident30());assert(json17('room30',{}).night)")
console.log('N2 lessons, mixed and retry, independent levels, guest, study to residence, tea and lamp passed')


// Exercise the actual button handlers for every part of the house under a new profile.
storage.kotobaPeople=JSON.stringify([{id:'haven',name:'home'},{id:'second',name:'other'}])
storage.kotobaActive='haven'
run=boot('index.html','#home')
run(`
 const S=()=>json17('room30',{})
 const tap=id=>$(id).onclick()
 const areaTest=i=>{tap('map31');tap('zone31-'+i)}
 const count=places31.reduce((a,p)=>a+p[3].split(' ').length,0)
 assert.equal(count,24)
 assert.deepEqual([0,2,3,11,12,50].map(listening31),[0,0,1,1,2,2])
 assert.equal(power16(),0)
 const old=JSON.stringify(journal)
 tap('call31-0');assert(!$('slip31').innerHTML.includes('ずっと'))
 tap('do31-0');assert($('slip31').innerHTML.includes('ずっと'))
 assert.equal(power16(),0)
 tap('do31-3');tap('do31-0');assert(S().prefs.dim)
 tap('close31')
 tap('call31-1');tap('do31-3');tap('do31-1');assert.equal(S().prefs.side,'lotus')
 tap('close31')
 tap('call31-2');tap('breeze30')
 for(let i=0;i<3;i++)tap('target31')
 assert(S().garland);assert.equal(Object.keys(S().met).length,3)
 for(let i=0;i<7;i++){
   const items=places31[i][3].split(' ')
   for(let j=0;j<items.length;j++){
     areaTest(i);tap(i===5&&j===1?'tea30':'act31-'+i+'-'+j)
     const card=$('slip31')
     assert(!/undefined|NaN/.test(card.innerHTML))
     if(i===1&&j===2){$('wish31').value='<img onerror=alert()>';tap('do31-0');assert(S().boat.note)}
     if(i===2&&j===2){tap('do31-2');assert.equal($('haven30')['data-still'],'yes')}
     if(i===3&&j===0){for(let z=0;z<3;z++)tap('do31-0');assert(card.innerHTML.includes('小塔'))}
     if(i===3&&j===2){tap('do31-1');tap('do31-0');assert(S().kept.length)}
     if(i===4&&j===0){tap('do31-2');assert.equal(S().flowers,3)}
     if(i===4&&j===3){for(let z=0;z<3;z++)tap('target31');assert(S().jar)}
     if(i===5&&j===2){tap('do31-2');assert.equal(S().snack,3)}
     if(i===5&&j===3){tap('do31-1');assert.equal(S().invited,1)}
     if(!$('resume31').hidden)tap('resume31')
   }
 }
 assert(S().swept&&S().teas===1&&S().night)
 areaTest(1);tap('act31-1-2')
 assert(!$('slip31').innerHTML.includes('<img onerror'))
 for(let m=0;m<5;m++){
   tap('mood31');tap('do31-'+m);assert.equal(S().mood,m)
   if(m!==1)tap('resume31')
 }
 assert.equal(JSON.stringify(journal),old)
 tap('return30')
`)
boot('index.html','#home')(`
 const state=json17('room30',{})
 assert(state.garland&&state.boat&&state.prefs.dim&&state.mood===4)
 assert.equal(Object.keys(state.met).length,3)
 $('return30').onclick()
`)
storage.kotobaActive='second'
boot('index.html','#home')(`
 const state=json17('room30',{})
 assert(!state.prefs.dim&&!state.boat&&!state.garland&&!state.teas)
 assert.equal(Object.keys(state.met).length,0)
`)
console.log('Haven: 24 actions, three spirits, first voices, memories, five moods, escape and profile separation passed')

