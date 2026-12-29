// Short, original N3 contexts. All answer choices are words in the selected book.
const scenes17=Object.fromEntries([
 ['休講','今日の午後、先生が急に病院に行くことになりました。二時からの日本語の授業はありません。','掲示板に書くお知らせのタイトルは？','休日 休憩 休暇','老师临时停课用「休講」。休憩是课间休息，休暇指休假。'],
 ['伝言','田中さんは今、席を外しています。戻ったら、明日の集合は九時だと伝えてください。','電話をかけた人が頼んだことは？','返事 予約 調査','请接电话的人代为转达，所以是「伝言」。'],
 ['欠席','日曜日の会議に出るつもりでしたが、子どもが熱を出しました。今回は家で子どもの世話をします。','この人は会議の返事にどの言葉を使いますか。','出席 出張 集合','决定留在家照顾孩子，说明这次会议要缺席。'],
 ['通勤','姉は駅の近くに引っ越しました。前は家から会社まで一時間でしたが、今は二十分です。','短くなったのは何の時間ですか。','通学 休憩 会議','家和公司之间的往返是「通勤」。去学校则是「通学」。'],
 ['会費','読書クラブでは毎月、一人五百円を集めています。部屋を借りるためのお金です。','メンバーが払うお金を何と言いますか。','収入 お礼 用紙','成员定期缴纳的是「会費」。'],
 ['通訳','外国から来たお客さんと店長は、話す言葉が違います。私は二人の間で、聞いたことをその場で別の言葉にして話しました。','私がした仕事は何ですか。','翻訳 連絡 予約','当场听取并口头转述用「通訳」。书面翻译常用「翻訳」。'],
 ['表紙','昨日買った本は、外側に大きな白い猫の絵があります。本を開くと、最初のページには何も描いてありません。','猫の絵があるのはどこですか。','記事 日記 会場','不用翻开书就能看见的封面叫「表紙」。'],
 ['かけ直す','すみません、今、電車の中です。駅に着いたら、こちらからもう一度電話します。','この人は電車を降りたら、どうしますか。','言い直す 書き直す 取り消す','稍后再拨电话用「電話をかけ直す」。'],
 ['取り消す','金曜のホテルを予約しました。でも旅行に行けなくなったので、部屋はもういりません。今からホテルに電話します。','この人は予約をどうしますか。','続ける 比べる 増やす','不再需要房间，要取消预订。「予約を取り消す」。'],
 ['輸入','この店のチーズはフランスで作られています。店の人が直接フランスから買って、日本に運んでいます。','日本の店がしていることは？','輸出 出張 調査','从日本商店的角度，商品从国外进入日本，是进口。'],
 ['不安','試験の結果は明日分かります。合格できたかどうか、心配で今夜は眠れそうにありません。','今の気持ちに最も近い言葉は？','安心 感動 感謝','担心得睡不着，是对结果感到不安。'],
 ['予報','朝、テレビで「午後は雨が降るでしょう」と聞いて、傘を持って出かけました。','この人が見たのは天気の何ですか。','記録 予定 感想','出门前看到的是未来的天气情况，搭配是「天気予報」。']
].map(([word,text,q,others,why])=>[word,{text,q,others:others.split(' '),why}]))
function situation17(c,x,m){
 const z=scenes17[x.jp]
 c.options ||= shuffle([x.jp,...z.others].map(word=>all17('n').find(v=>v.jp===word).id))
 const source=m===6?'<div class="jpLine">'+z.text+'</div>':'<button class="audio" onclick="speak17(true)">'+icon14('sound')+' 再听一次</button><div id="help17">'+(c.transcript?z.text:'')+'</div>'
 return '<p class="guide">'+modes17[m]+'</p>'+source+'<p lang="ja">'+z.q+'</p><div class="opts17">'+c.options.map((id,i)=>btn('<i>'+String.fromCharCode(65+i)+'</i>'+map17[id].jp,'mark17('+i+')','choice17')).join('')+'</div>'+btn('我不会','mark17(-1)','idk17')+(m===7?btn('无法播放？看原文','fallback17()','idk17'):'')
}
// Word IDs stay tied to the original textbook/graded databases.
const intro17=`わたしは田中です。|我姓田中。
僕は高校生です。|我是高中生。
中国から来た留学生です。|我是来自中国的留学生。
姉は大学生です。|姐姐是大学生。
来年、交換留学生として日本に行きます。|明年我要作为交换生去日本。
先生、おはようございます。|老师，早上好。
山田さんは部活の先輩です。|山田是社团里的前辈。
友だちと映画を見ます。|和朋友一起看电影。
ルームメートは料理が上手です。|室友很会做饭。
田中さん、どうぞ。|田中先生，请。
わたしは中国人です。|我是中国人。
父は韓国人です。|父亲是韩国人。
彼はイギリス人です。|他是英国人。
こちらは母です。|这位是我母亲。
はい、そうです。|是的，没错。
いいえ、違います。|不，不是的。
そうです。わたしの本です。|是的，是我的书。
いいえ、違います。|不，不对。
あっ、バスが来た！|啊，公交车来了！
あ、どうも。|啊，你好。
みなさん、こんにちは。|大家好。
はじめまして。田中です。|初次见面，我姓田中。
どうぞ、お入りください。|请进。
よろしくお願いします。|请多关照。
こちらこそ、よろしくお願いします。|我也请您多关照。
王さんは学生です。|小王是学生。
李さんのかばんです。|这是小李的包。
佐藤さんはどこですか。|佐藤在哪里？
木村さんと昼ご飯を食べます。|和木村一起吃午饭。
鈴木さんは先生です。|铃木是老师。
小野さんの本です。|这是小野的书。
ダニエルさんは留学生です。|丹尼尔是留学生。
キムさんは学生です。|小金是学生。
キム・ソナさんですか。|您是金善儿吗？
王小華さんはわたしの友だちです。|王小华是我的朋友。`.split('\n').map(x=>x.split('|'))
const books17={t:'新编日语教程 1',n:'JLPT N3 单词',g:'庭院入门词'}
const cards17=[
 ...flat16.map(x=>{
   const [k,j]=x.id.split('-').map(Number)
   const [ex,tr,focus]=x.ex||(!k&&intro17[j])||examples19[x.id]
   const key=({起きる:'起きます',行く:'行きます',食べる:'食べます',飲む:'飲みます',読む:'読みます',する:'します',帰る:'帰ります'})[x.jp]||x.jp.replace('～','')
   return {...x,k,book:'t',ex,tr,blank:focus||(ex?.includes(key)?key:null)}
 }),
 ...words.map((x,i)=>({...x,i,book:i<n3Base?'g':'n',id:'n'+i,y:x.kana,blank:x.jp==='取り消す'?'取り消した':extras[i-n3Base]?.[1]}))
]
const rootGroups22=roots22(cards17)
const map17=Object.fromEntries(cards17.map(c=>[c.id,c]))
const json17=(key,empty)=>{try{return JSON.parse(vault[key])||empty}catch{return empty}}
const grammar17=()=>json17('studyN3',{})
const journal=json17('garden17',null)||{
 selected:mem16.active||!known.length?'t':'n',words:{},rounds:{},recent:[],history:[],start:mem16.k||0
}
let saved17=true,pool17=[],paperFrom17='',paperList17=[],paperDraw17=[]
const today17=Rounds.day
const log17=id=>journal.words[id]||{}
const person17=()=>Learner.all.find(p=>p.id===Learner.id).name
const escape17=s=>String(s).replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';')
const all17=(b)=>cards17.filter(x=>!b||x.book===b)
const learned17=b=>all17(b).filter(x=>log17(x.id).learned)
const due17=()=>learned17().filter(x=>log17(x.id).due<=today17()).sort((a,b)=>log17(a.id).due-log17(b.id).due)
const missed17=()=>cards17.filter(x=>log17(x.id).error!=null)
const countDay17=()=>cards17.filter(x=>log17(x.id).first===today17()).length
function fresh17(b){
 const a=all17(b).filter(x=>!log17(x.id).learned)
 return b==='t'?[...a.filter(x=>x.k>=journal.start),...a.filter(x=>x.k<journal.start)]:a
}
function save17(){
 try{vault.garden17=JSON.stringify(journal);saved17=true}catch{saved17=false}
 try{vault.kotobaGarden=JSON.stringify(known);save16()}catch{}
 sync()
 const n=Math.min(12,countDay17()),r=due17().length
 for(const [id,label,amount] of [['deskR','今日复习',r+' 词'],['deskN','学习今日单词',n+' / 12'],['nd17','学习今日单词',n+'/12'],['rd17','今日复习',r+' 词']]){
   const e=$(id);e.textContent=amount;e.setAttribute('data-count',label+'　'+amount);e.setAttribute('aria-label',label+' '+amount);e.title=''
 }
 if(!saved17)$('toast').textContent='浏览器无法保存。本次学习只在当前页面有效。'
}
if(!journal.migrated){
 const oldDue=json17('wordDue',{})
 for(const x of cards17){
   const t=x.book==='t',done=t?passed16(x):known.includes(x.i)
   const saved=t?null:oldDue[x.i]
   if(done)journal.words[x.id]={learned:true,level:0,due:saved?.due?Rounds.day(new Date(saved.due)):today17()}
   else if(mem16.status[x.id]===1||saved)journal.words[x.id]={error:today17(),wrong:1,clean:0}
 }
 // Restore the remaining IDs from the former 5-card textbook rounds.
 const left=Object.values(mem16.rounds||{}).filter(Boolean).flatMap(r=>r.ids.slice(r.at))
 journal.firstIds=[...new Set(left)].filter(id=>map17[id]&&!log17(id).learned)
 journal.migrated=true
}
function close17(){
 stopWord21();reader.close();panel.close();practice17=null
 if(location.hash)history.replaceState(null,'',location.pathname+location.search)
 save17()
}
function back17(up){
 return '<button class="prev17" aria-label="返回上一级" title="返回" onclick="'+up+'">'+Learner.back+'</button>'
}
panel.oncancel=e=>{e.preventDefault();page.querySelector('.prev17')?.click()}
function header17(t,caption='ことばの魔法使い'){
 return '<div class="booktop"><small>'+caption+'</small><h2>'+t+'</h2></div>'
}
function sound17(){
 try{vault.sound17=Learner.enabled()?'off':'on'}catch{return}
 if(Learner.enabled())Learner.ping()
 $('sound17').textContent='答对音效　'+(Learner.enabled()?'开':'关')
}
function profile(){
 show(header17(escape17(person17()),'个人主页　/　本机档案')+
 '<div class="piece mage"></div><p>灵力 '+power16()+'　·　知力 76　·　体力 60　·　爱力 85</p><small>每学会一个新词，灵力增加 1 点。其他数值为示例。</small>'+
 '<button id="sound17" onclick="sound17()">答对音效　'+(Learner.enabled()?'开':'关')+'</button>'+
 btn('查看学习记录','book(2)')+btn('我的图鉴',"catalog(0,'profile()')")+
 '<hr><h3>切换学习者</h3><small>仅保存在当前浏览器，同一设备可切换查看。清除网站数据会丢失进度，请使用昵称。</small>'+
 Learner.all.map((p,i)=>btn(escape17(p.name)+(p.id===Learner.id?'　✓':''),'switch17('+i+')',p.id===Learner.id?'primary':'')).join('')+
 '<form class="inline17" onsubmit="event.preventDefault();switch17(-1)"><input id="new17" aria-label="昵称" maxlength="12" placeholder="新昵称" required><button>新建档案</button></form>')
}
function switch17(index){
 const name=$('new17').value.trim()
 if(index<0&&!name)return
 try{Learner.switchTo(index,index<0?name:'')}catch(e){$('notice').textContent=e.message}
}
const actions17=['继续背诵','复习单词','自检模式','词书选择']
function row19(name,info,fn,selected=false){
 const content='<span>'+name+'</span><small>'+info+'</small>'
 const cls='row19'+(selected?' picked19':'')
 return fn.endsWith('.html')||fn.includes('.html?')?'<a class="'+cls+'" href="'+fn+'">'+content+'</a>':btn(content,fn,cls)
}
function wordHub17(){
 const b=journal.selected,r=journal.rounds.learn?.[b]
 return '<section class="list19">'+
 row19('继续背诵',r?'上次学到 '+Object.keys(r.seen).length+' / '+r.ids.length:'每组 12 词',"setup17('learn')",true)+
 row19('复习单词',due17().length+' 词到期',"setup17('review')")+
 row19('自检模式','教材 / N3',"setup17('exam')")+
 row19('词书选择',books17[b],'shelf17()')+'</section>'
}
function book(section=0){
 lookup15=null;practice17=null
 if(section===4)return shelf17()
 const d=grammar17()
 const tier=['入门','初级','中级','中高级','高级'].map((name,i)=>i===2?'<a class="level open" aria-label="N3 中级" href="study.html?v=snow23"><b>N3　中级</b><span>已学 '+Object.keys(d.read||{}).length+' / '+D.length+'　›</span></a>':'<div class="level">N'+(5-i)+'　'+name+'<span>待开放</span></div>').join('')
 const tabs=['文法','单词','记录','笔记'].map((v,i)=>btn(v,'book('+i+')',i===section?'selected':'')).join('')
 const body=[tier,section===1?wordHub17():'',section===2?records17(d):'','<textarea id="memo" rows="7" aria-label="我的笔记" placeholder="今天遇见的词…"></textarea><small id="saved"></small>']
 show(header17('魔法书')+'<div class="booknav">'+tabs+'</div>'+body[section])
 if(section===3){
   const el=$('memo');try{el.value=vault.magicMemo||''}catch{}
   el.oninput=()=>{try{vault.magicMemo=el.value;$('saved').textContent='已存到当前浏览器'}catch{$('saved').textContent='无法保存，请复制笔记'}}
 }
}
function shelf17(){
 const sel=journal.selected
 const covers=['t','n'].map((b,j)=>btn('<span>'+(j?'日本語能力試験':'教材同步 · 第三版')+'</span><strong>'+(j?'JLPT<br>N3':'新编日语<br>教程 1')+'</strong><span>'+learned17(b).length+' / '+all17(b).length+' 词</span>',"pick17('"+b+"')",b===sel?'picked17':'')).join('')
 show(header17('词书选择','魔法书　/　单词')+'<div class="shelf17">'+covers+'</div>'+
 '<div class="list19">'+row19('正在学习',books17[sel],"setup17('learn',journal.selected,'shelf17()')",true)+
 row19('教材目录','16 课','contents16()')+row19('N3 词库','按词性、语种或汉字查找','browse15()')+row19('收藏',stars.length+' 词','browse15(3)')+'</div>','book(1)')
}
function pick17(b){
 journal.selected=b;mem16.active=b==='t';save17()
 if(b==='t')contents16()
 else setup17('learn',b,'shelf17()')
}
function contents16(u=Math.floor(journal.start/4)){
 show(header17('新编日语教程 1','词书选择　/　第三版')+
 '<div class="booknav">'+[0,1,2,3].map(j=>btn('单元 '+(j+1),'contents16('+j+')',j===u?'selected':'')).join('')+'</div>'+
 '<div class="stack16">'+course16.slice(u*4,u*4+4).map((c,j)=>'<button class="lesson16" onclick="lesson16('+(u*4+j)+')"><small>'+num16(u*4+j)+'</small><b>'+c.name+'</b><small>'+count16(c.items)+' / '+c.items.length+'</small></button>').join('')+'</div>'+
 btn('从上次位置继续',"pickText17()",'primary'),'shelf17()')
}
function pickText17(){
 journal.selected='t';mem16.active=true;save17()
 setup17('learn','t','contents16()')
}
function lesson16(k){
 const c=course16[k]
 show(header17(c.name,'新编日语教程 1　/　第 '+(k+1)+' 课')+
 '<p>已学 '+count16(c.items)+' / '+c.items.length+' 词</p>'+
 btn('从本课开始背诵','beginAt17('+k+')','primary')+
 row19('复习本课已学词',count16(c.items)+' 词',"setup17('chapter','t','lesson16("+k+")',"+k+")")+
 row19('本课自检','选题练习',"setup17('exam','t','lesson16("+k+")',"+k+")")+
 '<details class="all16 log19"><summary><span>本课词表</span><small>'+c.items.length+' 词</small></summary><div>'+c.items.map(x=>btn('<b>'+x.jp+'</b><small>'+x.y+'　'+x.cn+'</small>',"preview17('"+x.id+"','lesson16("+k+")')",'lesson16')).join('')+'</div></details>','contents16('+Math.floor(k/4)+')')
}
function beginAt17(k){
 const old=journal.rounds.learn?.t
 if(old&&old.ids.some(id=>map17[id].k!==k)){
   if(!confirm('切换起始课次会结束当前教材组。已通过的词、错词和答题记录都会保留。'))return
   delete journal.rounds.learn.t
 }
 journal.firstIds=[];journal.start=mem16.k=k;journal.selected='t';mem16.active=true;save17()
 setup17('learn','t','lesson16('+k+')')
}
const names17={magic:'我的魔法',learn:'继续背诵',review:'复习单词',chapter:'按章节复习',miss:'错词本',exam:'自检模式',daily:'学习今日单词',due:'今日复习'}
const modes17=['传统 · 图文记忆','听音选词','例句挖空','拼写假名','看假名选意思','看中文选日语','短文阅读 · N3','短文听力 · N3']
let config17={}
function options17(arr,sel){
 return arr.map(([val,name])=>'<option value="'+val+'" '+(String(val)===String(sel)?'selected':'')+'>'+name+'</option>').join('')
}
function select17(id,label,arr,sel,change=''){
 return '<label class="field17">'+label+'<select id="'+id+'" onchange="'+change+'">'+options17(arr,sel)+'</select></label>'
}
function setup17(kind,b=journal.selected,up='book(1)',k=-1){
 const learn=kind==='learn',exam=kind==='exam',review=kind==='review',chapter=kind==='chapter'
 config17={kind,b,up,k}
 if(learn&&b!==journal.selected){journal.selected=b;save17()}
 const back=chapter||kind==='miss'?"setup17('review')":'book(1)'
 const head=header17(names17[kind],learn?books17[b]:'魔法书　/　单词')
 const source=chapter||exam?select17('src17','范围',exam?[['t','新编日语教程 1'],['n','JLPT N3']]:[['t','新编日语教程 1']],b,'range17()')+'<div id="lesson17"></div>':''
 const extras=review?row19('按章节复习','选择课次',"setup17('chapter','t')")+row19('错词本',missed17().length+' 词',"setup17('miss')"):exam?row19('A4 自测单','单词与文法','paper17()'):''
 const fields=source+select17('method17','方式',modes17.slice(0,6).map((v,i)=>[i,v]),0,'poolInfo17()')+
 (learn?'':select17('size17','每组',[5,10,12,15,20,30].map(n=>[n,n+' 词']),review?30:12,'poolInfo17()'))
 show(head+'<div class="settings19">'+fields+'</div><div id="info17" class="note17"></div><div id="resume17"></div><div id="begin17"></div>'+
 (extras?'<div class="list19 extra19">'+extras+'</div>':'')+(kind==='miss'?'<div id="wrongList17"></div>':''),
 up==='book(1)'?back:up)
 range17(k)
}
function range17(k=-1){
 const c=config17
 if($('src17')){
  c.b=$('src17').value;c.k=c.b==='n'?-1:k
  $('lesson17').innerHTML=c.b==='t'?select17('ch17','课次',[
   ...(c.kind==='exam'?[[-1,'全册']]:[]),
   ...course16.map((x,j)=>[j,'第 '+(j+1)+' 课 · '+x.name])
  ],k===-1&&c.kind==='chapter'?journal.start:k,'poolInfo17()'):''
 }
 const method=$('method17'),count=c.kind==='exam'&&c.b==='n'?8:6
 if($('ch17'))c.k=+$('ch17').value
 const previous=journal.rounds[c.kind]?.[scope17()]?.method??0
 method.innerHTML=options17(modes17.slice(0,count).map((t,i)=>[i,i===0&&c.kind!=='learn'?'日中双向':t]),previous)
 poolInfo17()
}
function scope17(){
 const c=config17
 return c.kind==='learn'?c.b:['exam','chapter'].includes(c.kind)?c.b+':'+c.k:'all'
}
function listPool17(kind,b,k){
 if(kind==='magic')return rootGroups22.find(g=>g.key===b)?.items||[]
 if(kind==='learn'){
   const first=journal.firstIds?.filter(id=>!log17(id).learned).map(id=>map17[id])||[]
   return [...new Set([...(b==='t'?first:[]),...fresh17(b)])]
 }
 if(kind==='due')return due17()
 if(kind==='miss')return missed17().sort((x,y)=>(log17(y.id).wrong-log17(x.id).wrong)||(log17(x.id).clean-log17(y.id).clean))
 if(kind==='review')return learned17()
 return (kind==='exam'?all17(b):learned17(b)).filter(x=>k<0||x.k===k)
}
function eligible17(x,method){if(method>=6)return x.book==='n'&&Object.hasOwn(scenes17,x.jp);return method!==2||!!(x.ex&&x.blank&&x.ex.includes(x.blank))}
function poolInfo17(){
 const c=config17
 c.k=$('ch17')?+$('ch17').value:-1
 const s=journal.rounds[c.kind]?.[scope17()]
 const method=+$('method17').value
 pool17=listPool17(c.kind,c.b,c.k)
 const n=pool17.filter(x=>eligible17(x,method)).length
 $('resume17').innerHTML=s?btn('接着上次　·　'+(s.feedback?'上题反馈':s.queue[0]?.stage==='see'?'初识 '+Object.keys(s.seen).length+'/'+s.ids.length:s.finalRound?'复测 '+s.done.length+'/'+s.ids.length:'已答 '+s.turns+' 题')+' · '+modes17[s.method],"start17(true)",'primary'):''
 const size=Math.min(n,+$('size17')?.value||12)
 const guide={learn:'每 4 词一测，最后整组再练',review:'从已学词中抽取',exam:c.b==='n'?'可选短文阅读或听力':'答完自动交卷',chapter:'只复习本课已学词',miss:'在后续两个不同的日子独立答稳即可移出'}
 $('info17').textContent=n?(method===3?'看到纯假名词时，根据中文默写。':guide[c.kind]):method===2?'当前范围没有合适的例句。':c.kind==='miss'?'暂时没有错词。':c.kind==='learn'?'这本词书已经学完。':'还没有学过的词。'
 $('begin17').innerHTML=n?btn(s?'重新组题':(c.kind==='exam'?'开始自检':'开始学习')+'　·　'+size+(c.kind==='exam'?' 题':' 词'),'start17(false)',s?'link19':'primary'):c.kind==='learn'&&!method?btn('去复习',"setup17('review')"):''
 
 if(c.kind==='miss')$('wrongList17').innerHTML='<div class="scroll17">'+pool17.map(x=>'<p>'+x.jp+'　<small>'+x.y+' · 错 '+log17(x.id).wrong+' 次 · 订正 '+(log17(x.id).clean||0)+'/2 天</small></p>').join('')+'</div>'
}
function start17(resume){
 const c=config17,slot=scope17(),s=journal.rounds[c.kind]?.[slot]
 if(s&&!resume&&!confirm('重新组题会结束这一组，学过的词和作答记录会保留。'))return
 const m=+$('method17').value,size=+$('size17')?.value||12
 const {kind,b,up,k}=c
 openRound17(kind,slot,resume?s.method:m,size,()=>setup17(kind,b,up,k),resume,false)
}
function turn(prev){
 const leaf=$('leaf')
 leaf.className='';void leaf.offsetWidth;leaf.className=prev?'flip back':'flip'
 clearTimeout(timer);timer=setTimeout(()=>daily17(prev),matchMedia('(max-aspect-ratio:11/10)').matches?0:340)
}
function daily17(review){
 const b=journal.selected,n=countDay17(),r=due17()
 const pending=journal.rounds.learn?.[b]
 if(!review&&n>=12&&(!pending||pending.ids.some(id=>!log17(id).learned)))return show(header17('今日新词已完成','12 / 12')+'<p>今天的目标已经达成。</p>'+btn('继续背诵',"setup17('learn',journal.selected,'close17()')",'primary'))
 if(review&&!r.length&&!journal.rounds.due?.all){
  const next=Math.min(...learned17().map(x=>log17(x.id).due))
  return show(header17('今日复习已完成')+'<p>'+(isFinite(next)?'下一批单词将在 '+(next-today17())+' 天后复习。':'学完第一组新词，明天就能在这里复习。')+'</p>'+btn('回到首页','close17()','primary'))
 }
 if(!review&&pending&&pending.method!==0){
   return show(header17('接着上次的词组',books17[b])+'<p>这组用的是「'+modes17[pending.method]+'」。今日学习沿用进度，改为传统双向题。</p>'+btn('继续今日学习',"openRound17('learn',journal.selected,0,12-countDay17(),close17,true,true)",'primary'))
 }
 openRound17(review?'due':'learn',review?'all':b,0,review?30:12-n,close17,true,true)
}
let session17,goBack17,home17=false
function openRound17(kind,slot,method,size,back,resume,home){
 const rounds=journal.rounds[kind]||={}
 const prev=rounds[slot]
 if(resume&&prev)session17=prev
 else{
   const [b,k]=slot.split(':')
   let a=listPool17(kind,b,+(k??-1)).filter(x=>eligible17(x,method))
   if(['exam','review','chapter'].includes(kind)){
     const last=journal.history.find(r=>r.kind===kind&&r.slot===slot)?.ids||[]
     a=shuffle(a).sort((x,y)=>Number(last.includes(x.id))-Number(last.includes(y.id)))
   }
   if(!a.length){
     goBack17=back
     return show(header17('本轮没有更多单词')+btn('回到魔法书','book(1)','primary'),"goBack17()")
   }
   session17=rounds[slot]=Rounds.batch(a.slice(0,size).map(x=>x.id),kind,method,shuffle,slot)
   session17.size=size
 }
 goBack17=back;home17=home
 lookup15=null;practice17=session17;panel.close();paint17()
}
function exit17(){
 Snow23.clear()
 reader.close();stopWord21();practice17=null;save17()
 goBack17()
}
function preview17(id,up){
 const x=map17[id]
 if(x.book==='t')return sample19(id,false,up)
 show(header17(x.jp,books17[x.book])+btn('▷　'+x.y,"say(map17['"+id+"'].y)")+'<h3>'+x.cn+'</h3>'+(x.ex?'<p>'+x.ex+'<br><small>'+x.tr+'</small></p>':''),up)
}
function speak17(example=false){
 const c=session17.queue[0],x=map17[session17.feedback?.id||c.id]
 if(!session17.feedback&&c.type===7)return say(scenes17[x.jp].text,()=>fallback17(c,true))
 if(!session17.feedback&&c.type===1)return say(x.y,()=>fallback17(c,true))
 say(example&&x.ex?x.ex:x.y)
}
const norm17=s=>s.normalize('NFKC').replace(/[.・、。\s~〜～!！?？]/g,'').replace(/[ァ-ヶ]/g,l=>String.fromCharCode(l.charCodeAt(0)-96))
function testMode17(s,c){
 if(c.type!=null&&(!home17||[0,5].includes(c.type)))return c.type
 delete c.options
 let m=home17?0:s.method
 if(m===0)m=c.stage==='final'||c.again?5:0
 if((c.again||c.stage==='final')&&m===s.last?.[c.id]&&s.method===0)m=m===0?5:0
 if(c.again&&m===s.last?.[c.id])m=m===0?5:0
 if(c.stage==='bridge')m=4
 if(c.stage==='exam'&&m===0&&s.turns%2)m=5
 s.last ||= {};s.last[c.id]=c.type=m
 return m
}
function choices17(s,c,m){
 const x=map17[c.id],field=m===0||m===4?'cn':m===2?'blank':'jp'
 const label=v=>field==='blank'?v.blank||v.jp.replace('～',''):v[field]
 const rows=[x],pool=all17(x.book)
 const candidates=[...shuffle(s.ids.map(id=>map17[id])),...shuffle(pool.filter(z=>z.k===x.k)),...shuffle(pool)]
 for(const z of candidates){
   if(rows.some(a=>norm17(a.y)===norm17(z.y)||a.jp===z.jp||a.cn===z.cn||label(a)===label(z)))continue
   if(!label(z)||z.cn.split(/[（、，；]/)[0]===x.cn.split(/[（、，；]/)[0])continue
   rows.push(z);if(rows.length===4)break
 }
 c.options ||= shuffle(rows.map(r=>r.id))
 return c.options.map((id,i)=>btn('<i>'+String.fromCharCode(65+i)+'</i><span>'+label(map17[id])+'</span>',"mark17("+i+")",'choice17')).join('')
}
function quiz17(s,c,x){
 const m=testMode17(s,c),title=['选出中文意思','听读音，选出日语单词','选词填空','写出对应假名','选出中文意思','选出日语单词'][m]
 if(m>=6)return situation17(c,x,m)
 const audio='<button class="audio" aria-label="播放读音" onclick="speak17()">'+icon14('sound')+(m===1?'再听一次':'听读音')+'</button>'
 const prompt=[x.jp,'听一听','',norm17(x.jp)===norm17(x.y)?x.cn:x.jp,x.y,x.cn][m]
 const body=m===2?'<div class="jpLine">'+x.ex.replaceAll(x.blank,'（　　　）')+'</div><div class="zh">'+x.tr+'</div>':'<h1 lang="'+(m===5?'zh':'ja')+'">'+prompt+'</h1>'+([0,4,1].includes(m)?audio:'')
 const options=m===3?'<form onsubmit="event.preventDefault();mark17(-2)"><input placeholder="平假名或片假名" aria-label="假名" maxlength="60" autocomplete="off" required id="spell17"><button class="go">确认</button></form>':choices17(s,c,m)
 const hint=s.kind!=='exam'&&x.blank&&artIndex19[x.id]?(c.hinted?'':btn('给点提示','requestCue19(this)','idk17'))+'<div id="cue19" aria-live="polite">'+(c.hinted?cue19(x,c):'')+'</div>':''
 return '<p class="guide">'+title+'</p>'+body+'<div class="opts17">'+options+'</div>'+btn('我不会','mark17(-1)','idk17')+hint+(m===1?btn('无法播放？看假名','fallback17()','idk17'):'')+'<div id="help17"></div>'
}
function fallback17(c=session17.queue[0],auto=false){
 if(c!==session17.queue[0]||!reader.open||session17.feedback||!$('help17'))return
 const x=map17[c.id]
 c.transcript=true
 $('help17').textContent=(auto?'日语语音不可用，已切换为文字题。':'')+(c.type===7?scenes17[x.jp].text:'读音　'+x.y)
 save17()
}
function reveal17(){
 const s=session17,c=s.queue[0]
 if(c.stage!=='see')return
 if(!c.open){c.open=true;paint17();return}
 s.queue.shift();paint17()
}
function paint17(){
 Snow23.clear()
 const s=session17,c=s.queue[0],f=s.feedback
 if(!c&&!f)return finish17()
 const id=f?.id||c.id,x=map17[id],isSee=!f&&c.stage==='see',isN=x.book==='n'
 let body='',cta='',sound=false,star=''
 trail15=[]
 if(isN){
   wi=x.i;star='<button id="fav14" aria-label="收藏" aria-pressed="'+stars.includes(wi)+'" class="'+(stars.includes(wi)?'chosen':'')+'" onclick="star14()">'+icon14('star')+'</button>'
 }
 const pron='<button class="audio" onclick="speak17()">'+icon14('sound')+' '+x.y+'</button>'
 const sentence=x.ex?'<div class="sample"><button aria-label="朗读例句" onclick="speak17(true)">'+icon14('sound')+'</button><div><div class="jpLine" lang="ja">'+hit19(x.ex,x.blank)+kanaControl19(x)+'</div><div class="zh">'+x.tr+'</div></div></div>':''
 if(f){
  body='<div class="result17 '+(f.ok?'right17':'')+'"><span class="cub '+(f.ok?'':'sad')+'"></span><b>'+(f.ok?(f.hinted?'答对了，稍后再独立试一次':'答对啦！'): '再记一次，稍后还会遇到')+'</b></div><h1 lang="ja">'+x.jp+'</h1>'+pron+'<p class="meaning">'+x.cn+'</p>'+sentence+(!f.ok&&(tips19[x.jp]||x.note)?'<p class="tip19">'+(tips19[x.jp]||x.note)+'</p>':'')
  cta=btn(!c?'查看本组结果':'继续','advance17()','go')
 }else if(isSee){
  const r=journal.words[id]||={}
  if(!s.seen[id]){r.views=(r.views||0)+1;s.seen[id]=true;r.seenAt=Date.now()}
  body=learnCard19(x,c.open)

  cta=btn(c.open?(s.queue[1]?.stage==='test'?'开始小测':'下一个词'):'看答案','reveal17()','go')
  sound=c.open&&x.ex?x.ex:x.y
 }else{
   body=quiz17(s,c,x)
   if(c.type===1||c.type===7)sound=c.type===7?scenes17[x.jp].text:x.y
 }
 const stage=f?f.stage:c.stage
 const quiz=!f&&!isSee
 const snow=Snow23.active
 if(snow&&quiz&&s.kind!=='exam'&&c.type===0){
   const img=picture19(x)
   body=body.replace('听读音</button>',x.y+'</button>').replace('<div class="opts17">',img+'<div class="opts17">')
 }
 const title=({see:'初识',test:'小测',final:'整组复测',bridge:'穿插回想',exam:'自检'})[stage]
 const count=stage==='see'?Object.keys(s.seen).length:stage==='test'?s.ids.filter(id=>s.score[id]).length:s.done.length
 const label=s.kind==='exam'?'自检　'+count+' / '+s.ids.length:(home17?(s.kind==='due'?'今日复习':'今日新词'):names17[s.kind])+' · '+title+'　'+count+'/'+s.ids.length
 const pct=s.kind==='exam'?s.done.length:s.ids.reduce((a,id)=>a+(s.done.includes(id)?1:s.score[id]?0.55:s.seen[id]?0.2:0),0)
 const heading=snow&&quiz?(s.kind==='exam'?'单词自检':'单词练习'):label
 const progress=snow?'<div class="progress23"><div class="meter" style="width:'+100*pct/s.ids.length+'%"></div><small>'+(quiz?title+'　'+count+' / '+s.ids.length:'')+'</small></div>':'<div class="meter" style="width:'+100*pct/s.ids.length+'%"></div>'
 reader.innerHTML='<div class="paper"><div class="readerTop">'+back17('exit17()')+'<span>'+heading+'</span>'+star+'</div>'+progress+'<div class="leafText study17'+(quiz?' asking23':'')+'">'+body+'</div><footer><div id="readMsg" role="status"></div>'+cta+'</footer></div>'
 if(!reader.open)reader.showModal()
 reader.scrollTop=0;save17()
 if(!saved17)$('readMsg').textContent='本机空间不足，进度暂未保存。'
 if(sound&&!f&&(c.type===1||c.type===7)){
   if(c.transcript)fallback17(c)
   else say(sound,()=>fallback17(c,true))
 }
 else if(sound)say(sound)
 else stopWord21()
}
function advance17(){
 if(!session17.feedback)return
 session17.feedback=null
 if(!session17.queue.length)return finish17()
 if(home17&&session17.kind==='learn'&&countDay17()>=12&&session17.ids.some(id=>!log17(id).learned)){
  save17();reader.close();practice17=null;daily17(false);return
 }
 paint17()
}
function mark17(i){
 const s=session17,c=s.queue[0]
 if(s.feedback||!c||c.stage==='see')return
 const x=map17[c.id],ok=i===-2?norm17($('spell17').value)===norm17(x.y):i>=0&&c.options[i]===c.id
 const wasLearned=log17(x.id).learned
 Rounds.answer(s,journal.words,ok,shuffle)
 const r=log17(x.id)
 journal.recent.unshift({at:r.at,id:x.id,mode:c.type,text:!!c.transcript,hinted:!!c.hinted,kind:s.kind,ok})
 journal.recent.length=Math.min(journal.recent.length,300)
 if(x.book==='t'&&!ok&&!r.learned)mem16.status[x.id]=1
 if(r.learned&&!wasLearned){
   if(x.book==='t')mem16.status[x.id]=2
   else if(!known.includes(x.i))known.push(x.i)
 }
 if(s.kind!=='exam'&&ok)Learner.ping()
 if(s.kind==='exam'&&!s.queue.length)return finish17()
 if(Snow23.picked(s,i,ok))return
 paint17()
 if(ok&&s.kind!=='exam')spark19()
}
function finish17(){
 const s=session17,exam=s.kind==='exam',wrong=Object.keys(s.wrong),n=s.ids.length
 const score=n-wrong.length,kind=s.kind,slot=s.tag
 journal.history.unshift({at:Date.now(),kind,slot,score,ids:s.ids,tries:s.turns,method:s.method})
 journal.history.length=Math.min(80,journal.history.length)
 delete journal.rounds[kind][slot]
 reader.close();practice17=null;save17()
 if(score===n){if(exam)Learner.ping();celebrate()}
 let action=''
 if(kind==='magic'){
  action=btn('查看下一枚魔法','nextRoot22()','primary')
 }else if(kind==='learn'&&!fresh17(slot).some(x=>eligible17(x,s.method))){
  action=btn(home17?'回到首页':'返回词书',home17?'close17()':'shelf17()','primary')
 }else if(!home17&&kind!=='exam'){
  action=btn('继续下一组',"next17()",'primary')
 }else if(home17&&kind==='due'&&due17().length)action=btn('继续今日复习　·　还剩 '+due17().length,'daily17(true)','primary')
 else if(home17&&kind==='learn'&&countDay17()<12&&fresh17(journal.selected).length)action=btn('继续今日任务','daily17(false)','primary')
 else action=btn(home17?'回到首页':'再测一组',home17?'close17()':'next17()','primary')
 const list=(s.method>=6?s.ids:wrong).map(id=>'<p><b>'+map17[id].jp+'</b>　'+map17[id].y+'<br><small>'+map17[id].cn+'</small>'+(s.method>=6?'<br><small>'+(wrong.includes(id)?'再看一次 · ':'✓ ')+scenes17[map17[id].jp].why+'</small>':'')+'</p>').join('')
 show(header17(exam?'自检完成':kind==='magic'?'「'+slot+'」已点亮':'这一组记住了',names17[kind])+
   '<div class="halo15"><span class="cub"></span></div><h2>'+(exam?'答对 '+score:'通过 '+n)+' / '+n+'</h2>'+
   '<p class="note17">共答 '+s.turns+' 题 · '+(exam?'错题 '+wrong.length+' 个':'全程无误 '+score+' 词')+'</p>'+
   (list?'<details '+(exam?'open':'')+'><summary>'+(s.method>=6?'逐题解析':'本组错词　'+wrong.length)+'</summary>'+list+'</details>':'')+action+
   (exam&&wrong.length?btn('练习本组错词','redo17()'):'')+
   (home17?'':btn('回到'+names17[kind],'goBack17()')),'goBack17()')
}
function next17(){
 const {kind,tag,method,size}=session17
 openRound17(kind,tag,method,size,goBack17,false,false)
}
function redo17(){
 const ids=Object.keys(session17.wrong)
 const kind='miss',slot='all'
 if(journal.rounds.miss?.all&&!confirm('练习本组错词会结束之前的错词组。继续吗？'))return
 journal.rounds[kind] ||= {}
 journal.rounds[kind][slot]=Rounds.batch(ids,kind,0,shuffle,slot)
 journal.rounds[kind][slot].size=ids.length
 openRound17(kind,slot,0,ids.length,()=>setup17('exam'),true,false)
}
function date17(t){return new Date(t).toLocaleDateString('zh-CN',{month:'2-digit',day:'2-digit'})}
function records17(g){
 const list=cards17.filter(x=>journal.words[x.id]),learned=learned17().length
 const grammar=D.filter(x=>g.read?.[x.id]||g.attempts?.[x.id]||g.memory?.[x.id]||Object.hasOwn(g.errors||{},x.id))
 const details=(name,info,lines)=>'<details class="log19"><summary><span>'+name+'</span><small>'+info+'</small></summary><div class="scroll17">'+(lines.join('')||'<p class="note17">还没有记录</p>')+'</div></details>'
 return '<div class="list19">'+details('单词记录','已学 '+learned+' 词',list.sort((a,b)=>(log17(b.id).at||0)-(log17(a.id).at||0)).map(x=>{
  const r=log17(x.id)
  return '<div class="history19"><b>'+x.jp+'</b>　'+x.y+'<br><small>'+x.cn+' · '+(r.learned?'已学':'练习中')+' · 答 '+(r.tries||0)+' 次 · 错 '+(r.wrong||0)+' 次</small></div>'
 }))+details('文法记录','已学 '+Object.keys(g.read||{}).length+' 项',grammar.map(x=>{const r=g.attempts?.[x.id];return '<div class="history19">'+x.name+'　<small>'+(g.read?.[x.id]?'已学':'练习过')+(r?' · 答 '+r.total+' 次 · 错 '+r.miss+' 次':'')+'</small></div>'}))+
 details('学习与自检',journal.history.length?'最近 '+journal.history.length+' 组':'暂无记录',journal.history.map(z=>'<div class="history19">'+date17(z.at)+'　'+names17[z.kind]+'　'+z.score+'/'+z.ids.length+' 无误<br><small>'+z.ids.map(id=>map17[id].jp).join('、')+'</small></div>'))+
 details('逐题记录',journal.recent.length?'最近 '+journal.recent.length+' 题':'暂无记录',journal.recent.map(z=>'<div class="history19">'+date17(z.at)+'　'+map17[z.id].jp+' · '+(z.ok?(z.hinted?'提示后答对':'答对'):'再练')+'<br><small>'+names17[z.kind]+' · '+(z.mode===0?'看日语选中文':modes17[z.mode])+(z.text?'（文字题）':'')+'</small></div>'))+
 row19('错词本',missed17().length+' 词',"setup17('miss','t','book(2)')")+
 row19('文法错题',Object.keys(g.errors||{}).length+' 项','study.html?v=snow23#errors')+
 details('更多','课堂工具',[btn('A4 自测单','paper17(true)')+'<a href="n3.html?v=snow23">云间小课</a>'])+'</div>'
}
// Private print sheet: no learner names, scores or responses leave the browser.
function paper17(fromRecords=false){
 paperFrom17=fromRecords?'book(2)':"setup17('exam')"
 show(header17('A4 自测单','ことばの魔法使い　/　纸上练习')+
 select17('topic17','练习内容',[['both','单词与文法'],['word','单词'],['grammar','N3 文法']],'both','paperPool17()')+
 select17('from17','抽题范围',[['learned','已学内容'],['wrong','错题本']],'learned','paperPool17()')+
 select17('amount17','每张题量',[6,8,10,12].map(n=>[n,'最多 '+n+' 题']),12,'paperPick17()')+
 '<p class="note17" id="ready17"></p><details class="log17"><summary>手动选择题目</summary><button onclick="clearSelection17()">清空勾选</button><div class="scroll17" id="manual17"></div></details>'+
 '<div class="half15">'+btn('随机换题','paperPick17()')+btn('生成自测单','drawSheet17(false)','primary')+'</div>'+
 '<div id="preview17"></div>',paperFrom17)
 paperPool17()
}
function paperPool17(){
 const topic=$('topic17').value,errors=$('from17').value==='wrong',g=grammar17()
 const vocab=(errors?missed17():learned17()).map(x=>({id:x.id,q:x.jp,a:(x.y===x.jp?'':x.y+'　')+x.cn,kind:'单词'}))
 const grammar=D.filter(x=>errors?Object.hasOwn(g.errors||{},x.id):g.read?.[x.id]).map(x=>({id:'p'+x.id,q:x.name,a:x.m,kind:'文法'}))
 paperList17=topic==='both'?vocab.concat(grammar):topic==='word'?vocab:grammar
 $('manual17').innerHTML=paperList17.map((item,j)=>'<label><input type="checkbox" value="'+j+'" onchange="manual17change(this)">'+item.q+'　<small>'+item.kind+'</small></label>').join('')
 paperPick17()
}
function clearSelection17(){
 paperDraw17=[]
 $('manual17').querySelectorAll('input').forEach(e=>e.checked=false)
 sheetInfo17()
}
function manual17change(el){
 const item=paperList17[+el.value]
 if(el.checked&&paperDraw17.length>=+$('amount17').value){
  el.checked=false;$('ready17').textContent='已达上限，先取消一个勾选再替换。';return
 }
 if(el.checked)paperDraw17.push(item)
 else paperDraw17=paperDraw17.filter(x=>x!==item)
 sheetInfo17()
}
function sheetInfo17(){
 $('preview17').innerHTML=''
 $('ready17').textContent=paperList17.length?'可选 '+paperList17.length+' 项 · 本张已选 '+paperDraw17.length+' 题':'当前范围还没有题目。学完一组或积累错题后再来吧。'
}
function paperPick17(){
 const a=shuffle(paperList17.filter(x=>x.kind==='单词')),b=shuffle(paperList17.filter(x=>x.kind==='文法'))
 paperDraw17=[]
 while(paperDraw17.length<+$('amount17').value&&(a.length||b.length)){
   paperDraw17.push(paperDraw17.length%2?(b.pop()||a.pop()):(a.pop()||b.pop()))
 }
 paperDraw17.sort((x,y)=>x.kind===y.kind?0:x.kind==='单词'?-1:1)
 $('manual17').querySelectorAll('input').forEach(e=>e.checked=paperDraw17.includes(paperList17[+e.value]))
 sheetInfo17()
}
function drawSheet17(key){
 if(!paperDraw17.length){$('ready17').textContent='请先选择有学习记录的内容。';return}
 const el=$('preview17')
 el.innerHTML='<canvas id="canvas17" width="2480" height="3508" aria-label="A4 预览"></canvas><div class="half15">'+btn(key?'回到试题':'查看答案','drawSheet17('+!key+')')+btn('打印本页','printSheet17()')+'</div><a class="primary" id="dl17" download="魔法使_'+(key?'参考答案':'自测单')+'.png">保存'+(key?'答案':'试题')+'图片 · PNG</a>'
 const canvas=$('canvas17'),ctx=canvas.getContext('2d')
 ctx.scale(2,2)
 const ink='#423658',purple='#7658a0',pale='#e0d4ef'
 function line(x,y,a,b,color=pale,w=1){
   ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()
 }
 function txt(str,x,y,size=21,color=ink,w=400,width=990){
   ctx.fillStyle=color;ctx.font=w+' '+size+'px "PingFang SC","Yu Gothic","Microsoft Yahei",sans-serif'
   ctx.fillText(str,x,y,width)
 }
 function star(x,y,r){
   ctx.fillStyle='#c59a5b';ctx.beginPath()
   for(let i=0;i<8;i++){
    const a=i*Math.PI/4,d=i%2?r/4:r;ctx.lineTo(x+Math.sin(a)*d,y+Math.cos(a)*d)
   }
   ctx.closePath();ctx.fill()
 }
 ctx.fillStyle='#fff';ctx.fillRect(0,0,1240,1754)
 ctx.strokeStyle='#ccbbdf';ctx.lineWidth=1.6
 ctx.strokeRect(54,54,1132,1646);ctx.strokeRect(61,61,1118,1632)
 const gradient=ctx.createLinearGradient(61,60,1160,204)
 gradient.addColorStop(0,'#eee6fa');gradient.addColorStop(1,'#fffdf9')
 ctx.fillStyle=gradient;ctx.fillRect(62,62,1116,160)
 txt('ことばの魔法使い',106,116,21,purple,600)
 txt(key?'参考答案':'魔法书 · 随堂自测',104,183,44,ink,700)
 // A trailing wisteria branch drawn with vector petals, safe on offline canvases.
 ctx.save();ctx.translate(1166,70)
 for(let j=0;j<7;j++){
   const x=-20-j*52,h=[57,114,83,51,89,55,30][j]
   line(x,0,x-10,h,'#95a28a',1.5);line(x,2,x-53,6,'#95a28a',2)
   for(let i=0;i<h/11;i++){
     ctx.fillStyle=['#bc9bdb','#8e78be','#d7bfea'][i%3];ctx.beginPath()
     ctx.ellipse(x-i+(i%2?7:-7),14+i*10,9-i*.45,13-i*.6,i%2?.65:-.65,0,2*Math.PI);ctx.fill()
   }
   ctx.fillStyle='#a6b9a4';ctx.beginPath();ctx.ellipse(x-24,9,7,18,1,0,Math.PI*2);ctx.fill()
 }
 ctx.restore()
 txt('姓名',105,278);line(166,284,405,284);txt('日期',468,278);line(536,284,788,284)
 txt('得分                  / '+paperDraw17.length,900,278)
 txt(key?'按题号核对。中文意思相近也可以。':'单词请写读音和中文意思，纯假名词只写中文。文法请写核心用法。',105,334,21,purple)
 const h=Math.min(156,1248/paperDraw17.length)
 paperDraw17.forEach((item,j)=>{
   const y=384+h*j
   txt(num16(j),105,y+40,24,purple,600)
   txt(item.kind,161,y+40,19,'#806997')
   txt(item.q,247,y+42,29,ink,600,368)
   if(key){
     const chars=Array.from(String(item.a))
     const size=chars.length>38?18:22
     for(let p=0;p<chars.length&&p<66;p+=22)txt(chars.slice(p,p+22).join(''),634,y+26+p/22*27,size,purple,400,491)
   }else line(638,y+58,1123,y+58,'#998bad',1.2)
   line(104,y+h-13,1126,y+h-13)
 })
 const bottom=384+h*paperDraw17.length+35
 if(bottom<1430){
   txt(key?'讲评笔记':'错题订正与笔记',105,bottom,21,purple,600)
   for(let y=bottom+74;y<1600;y+=84)line(106,y,1120,y)
 }
 star(516,1653,12);star(722,1653,12)
 txt('言の葉の手帖',548,1661,22,purple,500)
 $('dl17').href=canvas.toDataURL('image/png')
 canvas.scrollIntoView({block:'nearest'})
}
function printSheet17(){
 const pic=new Image();pic.id='print17';pic.src=$('canvas17').toDataURL()
 document.getElementById('print17')?.remove()
 document.body.append(pic)
 pic.onload=()=>{panel.close();window.print();if(!panel.open)panel.showModal();pic.remove()}
}
window.addEventListener('focus',()=>{if(!reader.open&&!panel.open)refresh17()})
function refresh17(){
 const current=json17('garden17',null)
 if(current)Object.assign(journal,current)
 known=json17('kotobaGarden',known);Object.assign(mem16,json17('kotobaText1',{}));save17()
}
bootSeason22()
save17()
openShelf()
