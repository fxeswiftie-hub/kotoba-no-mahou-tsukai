// A reference to a picture describes a context. It never changes a word's readings.
function picture19(x){
 const code=artIndex19[x.id]
 if(!code)return ''
 const set={c:'art/lesson30',b:'art/n2-29',s:'art/study',r:'art/road',d:'art/daily',o:'art/objects',n:'n3words',p:'pal'}[code[0]]
 const file=set||'story'+code[0],n=Number(code.slice(1))-(set?1:0),wide=file.startsWith('art/')
 const cols=wide?5:3,rows=wide?5:4
 // These are optical centres of the vignettes in the 1254px N2 artwork.
 const isB=code[0]==='b'
 const px=isB?([134,381,625,868,1124][n%5]-125.4)/10.032:(n%cols)*100/(cols-1)
 const py=isB?([142,394,646,884,1128][Math.floor(n/5)]-125.4)/10.032:Math.floor(n/cols)*100/(rows-1)
 return '<div class="art19" aria-hidden="true"><div style="background-image:url('+file+'.webp);background-size:'+cols*100+'% '+rows*100+'%;background-position:'+px+'% '+py+'%"></div></div>'
}
const families19=[
 '今朝 昨日 今日 おととい 毎朝 毎日 朝 夜 午後 週末','毎日 時々 よく いつも あまり','毎日 毎朝 今週 今月 今年','起きる 寝る 休む','行く 来る 帰る','学校 学生 留学生 小学校 大学 大学院 大学生','食べる 飲む 作る','コーヒー お茶 水 飲み物','朝ご飯 ご飯 パン 夕飯','読む 書く 聞く 話す','スポーツ 運動 水泳 テニス スキー','緊張 安心 不安','わたし 僕 彼女 彼','交換留学生 留学生 大学生 学生','あ あっ あのう え ええ','これ それ あれ どれ','ここ そこ あそこ どこ','この その あの どの','母 お母さん 父 お父さん 姉 弟 家族','こちら そちら どちら','はい いいえ そうです 違います','先生 教師 先輩 学生','友だち 先輩 ルームメート','中国人 韓国人 イギリス人','あります います','上 下 中 隣 近く','ビール ワイン 飲み物','何時 ～時 ～分 半 時間','～ごろ ぐらい どのぐらい','家 部屋 建物','教室 図書館 自習室 体育館','何 何人 何時 何名 何回 何度','静か 賑やか','暑い 寒い 暖かい 涼しい','大きい 小さい','甘い 辛い おいしい 味','買う 買い物 値段 いくら','安い 高い','多い 少し たくさん','上手 得意 苦手 弱い','授業 練習 勉強 宿題','時間 午後 ～時','相談する 相談 確認 連絡','電話 携帯電話 かけ直す','映画 テレビ ビデオ','開く 開ける','始まる 始める','続く 続ける','変わる 変える','増える 増やす 減る 減らす','借りる 返す 返却','週末 先週 今週 週間','頭 体 筋肉 足首 手首','風邪 熱 咳 薬剤師 風邪薬','駅 バス 電車 東口','書き直す 言い直す かけ直す 直す','日記 記録 記事','定価 割引 半額','機会 チャンス タイミング','店 店員 お客さん','わあ へえ え','乾杯 パーティー クリスマス','頑張る 練習 試合 勝つ','先生 ～さん ～様','写真 撮る アルバム','紙 用紙 書類','天気 予報 曇り 気温','アルバイト 仕事 会社','すみません ありがとうございます どういたしまして','おはようございます こんにちは こんばんは','はじめまして よろしくお願いします こちらこそ'
].map(g=>g.split(' '))
const tips19={
 友だち:'说“和朋友一起”用「友だちと」，说“成为朋友”用「友だちになる」。',
 姉:'对别人提到自己的姐姐用「姉」。称呼姐姐、谈对方的姐姐时用「お姉さん」。',
 お父さん:'跟爸爸说话，或说别人的爸爸用「お父さん」。向外人介绍自己爸爸，通常用「父」。',
 お母さん:'称呼妈妈，或谈到别人的妈妈用「お母さん」。向外人介绍自己妈妈时，通常说「母」。',
 何:'「何ですか」读なんですか。「何を」读なにを。把后面的词也一起读出来。',
 雨:'说“下雨”用「雨が降る」。雨停了则说「雨がやむ」。',
 乗る:'上车用「に乗る」，下车常说「を降りる」。试着把「電車」换成「バイク」。',
 降りる:'把乘坐的交通工具放在「を」前，把下车的地点放在「で」前。如「駅でバスを降りる」。',
 熱:'「熱がある」表示发烧。量体温是「体温を測る」。',
 起こす:'说叫醒谁，用「人を起こす」。自己醒来时说「目が覚める」。',
 混ぜる:'混合东西用「を混ぜる」。如果说颜色混在了一起，用「色が混ざる」。',
 濡れる:'雨淋湿了衣服，用「服が濡れる」。主动把毛巾弄湿，用「タオルを濡らす」。',

 書き直す:'書き是書きます去掉ます。后面接「直す」表示把前面的动作重新做一遍。地址写错了，重写就是「書き直す」。',
 言い直す:'「言います」去掉ます，加上「直す」。话没说清楚，换个说法再说一遍。',
 かけ直す:'「電話をかける」是打电话。去掉ます接「直す」，就成了再打一次。也记住「言い直す」「書き直す」。',
 通学:'「通」有定期往返的意思。「学」指学校，「勤」指工作。去上学是通学，去上班是通勤。',
 通勤:'每天往返于家和单位叫「通勤」。把「勤」换成「学」，就成了上下学的「通学」。',
 休憩:'「休」和「憩」都含休息的意思。学习或工作间歇用「休憩」，单位准的假期用「休暇」。',
 休暇:'「休暇を取る」是请假、休假。休息十分钟再继续工作，则用「休憩する」。',
 予定:'「予」是事先，「定」是定下。事先定好的安排是「予定」，提前订好位子则用「予約」。',
 予報:'「予」是事先，「報」是告知。想一想提前告诉大家明天天气的「天気予報」。',
 予想:'「予」是事先，「想」是设想。事情还没发生，先想结果如何，比如预测比赛的胜负。',
 翻訳:'翻译文章用「翻訳」。当场把别人说的话译出来，通常用「通訳」。',
 通訳:'口头翻译用「通訳」。同一个「訳」，放在「翻訳」中常指书面翻译。',
 増える:'数量自己变多用「数が増える」。主动把数量增加用「数を増やす」。',
 減る:'数量变少用「数が減る」。主动减少数量用「数を減らす」。',
 直る:'坏了的东西恢复正常用「時計が直る」。自己动手修好它用「時計を直す」。',
 直す:'「時計を直す」是修表。接在另一个动词的ます形去掉ます后，还能表示重做，如「書き直す」。',
今朝:'「今朝」整体读 けさ。和「毎朝（まいあさ）」一起记，别把两个字逐个拼读。',起きる:'自己起床用「起きる」。叫醒别人用「人を起こす」。闹钟响了，七時に起きる。',朝ご飯:'「朝＋ご飯」是早饭。口语里还可以换成「昼ご飯」「晩ご飯」。',毎日:'「毎」读 まい，放在时间词前表示每一次。毎朝、毎週、毎月也是这样。',新聞:'日语「新聞」是报纸。看新闻节目说「ニュースを見る」。',勉強:'名词接「する」变成动词。日本語の勉強をする，也可以说日本語を勉強する。',学校:'注意中间的促音「っ」，在「こ」之前停一拍。说去学校，用「学校に行く」。',帰る:'回家、回自己的国家都能用「帰る」。它是五段动词，礼貌形为「帰ります」。',行く:'目的地后用「に」或「へ」。过去式是「行った」，て形是「行って」。',する:'在活动名词后加「する」就可以说做什么。比如「練習する」「勉強する」。',食べる:'吃的东西放在「を」前。礼貌地说，用「食べます」。',飲む:'喝什么用「を」标记。也用来表示服药，如「薬を飲む」。',読む:'阅读对象用「を」。原形「読む」，礼貌形「読みます」，て形「読んで」。',書く:'把内容放在「を」前，用「に」指出写在哪里，例如「紙に名前を書く」。',何時:'问几点读「なんじ」。回答时注意「四時（よじ）」「七時（しちじ）」「九時（くじ）」。','～分':'分钟数会变音。两分钟读「にふん」，五分钟读「ごふん」，十分钟常读「じゅっぷん」。','～本':'数细长的物品。一本（いっぽん）、二本（にほん）、三本（さんぼん）。','～人':'一人（ひとり）、二人（ふたり）要整体记。从三人（さんにん）开始常用「にん」。','～ごろ':'放在时间点后。「七時ごろ」是七点左右，「七時間ぐらい」是大约七个小时。',あります:'无生命事物的存在用「あります」。人、猫等有生命的对象用「います」。',います:'先说地点，再用「が」引出人或动物。物品则用「あります」。',あまり:'初学先记「あまり＋否定」表示不太……。',しか:'把「しか」和后面的否定一起记，突出数量少。',写真:'拍照习惯说「写真を撮る」。动词「撮る」读 とる。',留学生:'先记「留学（りゅうがく）」，再加表示学生的「生（せい）」。',交換留学生:'分成「交換（こうかん）」和「留学生（りゅうがくせい）」来读。',先生:'称呼对方可以说「先生」。介绍自己的职业通常用「教師です」。',街中:'表示市区常读「まちなか」。表示满大街、整个城镇时可读「まちじゅう」。',おととい:'写作「一昨日」，日常会话常读 おととい。',今日:'表示今天时通常整体读 きょう。',大人:'「大人」整体读 おとな。',寝る:'表示上床睡觉，可以说「十一時に寝る」。',緊張:'「緊張する」表示感到紧张。说有点紧张，可以用「少し緊張しています」。',借りる:'借进来用「借りる」，借给别人用「貸す」。',開く:'门自己开了用「ドアが開く」。人把门打开用「ドアを開ける」。',開ける:'有意把某物打开，对象后接「を」。门自己开了用「ドアが開く」。',毎朝:'「毎（まい）＋朝（あさ）」。每天早上做的事可以直接接在「毎朝」后面。',わたし:'写作「私」。初次见面介绍自己可以说「わたしは〇〇です」。',僕:'男性常用的第一人称。正式场合用「私」更稳妥。',韓国人:'「韓国（かんこく）」接「人（じん）」表示国籍。数人数时「人」又常读 にん。',中国人:'「中国（ちゅうごく）」接「人（じん）」表示国籍。',音楽:'这里「楽」读 がく。「楽しい」则读 たのしい。',看護婦:'这是旧称。今天不分性别通常说「看護師（かんごし）」。',一日:'表示一天时读「いちにち」，每月一号读「ついたち」。'
}
const parts19={
 学校:'学 がっ 校 こう',学生:'学 がく 生 せい',大学:'大 だい 学 がく',大学生:'大 だい 学 がく 生 せい',留学生:'留 りゅう 学 がく 生 せい',先輩:'先 せん 輩 ぱい',先生:'先 せん 生 せい',日本語:'日 に 本 ほん 語 ご',英語:'英 えい 語 ご',毎日:'毎 まい 日 にち',毎朝:'毎 まい 朝 あさ',午前:'午 ご 前 ぜん',午後:'午 ご 後 ご',時間:'時 じ 間 かん',何時:'何 なん 時 じ',朝ご飯:'朝 あさ ご ご 飯 はん',新聞:'新 しん 聞 ぶん',緊張:'緊 きん 張 ちょう',授業:'授 じゅ 業 ぎょう',食堂:'食 しょく 堂 どう',勉強:'勉 べん 強 きょう',図書館:'図 と 書 しょ 館 かん',電車:'電 でん 車 しゃ',会社:'会 かい 社 しゃ',写真:'写 しゃ 真 しん',家族:'家 か 族 ぞく',旅行:'旅 りょ 行 こう',料理:'料 りょう 理 り',仕事:'仕 し 事 ごと',電話:'電 でん 話 わ',音楽:'音 おん 楽 がく',天気:'天 てん 気 き',運動:'運 うん 動 どう',書き直す:'書き かき 直す なおす',言い直す:'言い いい 直す なおす',かけ直す:'かけ かけ 直す なおす',取り出す:'取り とり 出す だす',取り消す:'取り とり 消す けす'
}
function ruby19(x){
 if(x.book==='n'&&/^[一-龥]+$/.test(x.jp)&&[...x.jp].map(k=>reading15(x,k)).join('')===x.y)
   return [...x.jp].map(k=>'<ruby>'+k+'<rt>'+reading15(x,k)+'</rt></ruby>').join('')
 if(x.book==='b'&&x.jp!==x.y){
  const blocks=x.jp.match(/[一-龥]+|[ぁ-ん]+/g)
  const chunks=x.y.match(new RegExp('^'+blocks.map(v=>/[一-龥]/.test(v)?'(.+?)':v).join('')+'$'))
  let i=0
  if(chunks)return blocks.map(v=>/[一-龥]/.test(v)?'<ruby>'+v+'<rt>'+chunks[++i]+'</rt></ruby>':v).join('')
 }
 const parts=parts19[x.jp]?.split(' ')
 if(parts&&parts.filter((_,i)=>i%2).join('')===x.y)
  return parts.map((a,i)=>i%2?'':'<ruby>'+a+'<rt>'+parts[i+1]+'</rt></ruby>').join('')
 const split=x.jp.match(/^([一-龥]+)([ぁ-ん]+)$/)
 if(split&&x.y.endsWith(split[2]))return '<ruby>'+split[1]+'<rt>'+x.y.slice(0,-split[2].length)+'</rt></ruby>'+split[2]
 return x.jp===x.y?x.jp:'<ruby>'+x.jp+'<rt>'+x.y+'</rt></ruby>'
}
function near19(x){
 const group=families19.find(a=>a.includes(x.jp))||[]
 const similar=cards17.filter(y=>y.id!==x.id&&y.jp!==x.jp&&(han(x).some(k=>y.jp.includes(k))||group.includes(y.jp)))
 const hits=similar.sort((a,b)=>Number(group.includes(b.jp))-Number(group.includes(a.jp)))
 const arr=hits.filter((v,i)=>hits.findIndex(t=>v.jp===t.jp)===i).slice(0,5)
 return arr.length?'<p class="zh">同主题或同汉字的词　·　点词听读音</p><div class="linkwords19">'+arr.map(v=>btn('<b lang="ja">'+v.jp+'</b><span>'+v.y+'</span><small>'+v.cn+'</small>',"say(map17['"+v.id+"'].y)")).join('')+'</div>':''
}
function hit19(s,w){return w&&s.includes(w)?s.replace(w,'<mark>'+w+'</mark>'):s}
function sayBtn19(x,what,caption){
 return btn(icon14('sound')+caption,"say(map17['"+x.id+"']."+what+")",'audio')
}
function kanaControl19(x){
 const reading=kana19[x.id]
 if(!reading||x.ex===reading)return ''
 return '<button type="button" class="kanaBtn19" aria-expanded="false" onclick="toggleKana19(this)">假名</button><span class="kanaLine19" hidden lang="ja">'+reading+'</span>'
}
function toggleKana19(b){
 const line=b.nextElementSibling
 line.hidden=!line.hidden;b.setAttribute('aria-expanded',String(!line.hidden))
}
function example19(x){
 return '<div class="sentence19"><div class="jpLine" lang="ja">'+hit19(x.ex,x.blank)+sayBtn19(x,'ex','<span class="sr19">朗读例句</span>')+kanaControl19(x)+'</div><div class="zh">'+x.tr+'</div></div>'
}
function practicePad19(x){
 return '<div class="pad19"><div class="spell19" lang="ja">'+ruby19(x)+'</div><p class="zh">看一遍，遮住后凭记忆写一遍。</p><div class="write19"><div lang="ja" id="trace19">'+x.jp+'</div><canvas id="hand19" width="960" height="342" aria-label="手写练习区"></canvas></div><div class="row">'+btn('隐藏字帖','cover19(this)')+btn('清空笔迹','wipe19()')+'</div></div>'
}
function cover19(b){
 const el=$('trace19');el.hidden=!el.hidden
 reader.querySelector('.study17').classList.toggle('masked19',el.hidden)
 b.textContent=el.hidden?'显示字帖':'隐藏字帖'
}
function wipe19(){const c=$('hand19');c.getContext('2d').clearRect(0,0,c.width,c.height)}
function bindPad19(){
 const c=$('hand19')
 if(!c||!c.getBoundingClientRect||c.onpointerdown)return
 const g=c.getContext('2d')
 let pen=null
 function xy(e){const b=c.getBoundingClientRect();return [(e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height]}
 g.strokeStyle='#614681';g.lineWidth=6;g.lineCap=g.lineJoin='round'
 c.onpointerdown=e=>{if(pen!=null)return;pen=e.pointerId;c.setPointerCapture(pen);g.beginPath();g.moveTo(...xy(e))}
 c.onpointermove=e=>{if(e.pointerId!==pen)return;g.lineTo(...xy(e));g.stroke();g.beginPath();g.moveTo(...xy(e))}
 c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{if(e.pointerId===pen)pen=null}
}
function tab19(i){
 reader.querySelector('.study17').classList.toggle('masked19',i===1&&$('trace19').hidden)
 reader.querySelectorAll('.tabs19 button').forEach((b,j)=>{b.classList.toggle('current',i===j);b.setAttribute('aria-pressed',i===j)})
 reader.querySelectorAll('.pane19').forEach((b,j)=>b.hidden=i!==j)
 bindPad19()
}
function moreUses28(x){
 return (use28[x.id]||[]).map(([jp,zh,mark],i)=>
  '<div class="sentence19"><div lang="ja" class="jpLine">'+hit19(escape17(jp),escape17(mark))+
  btn(icon14('sound')+'<span class="sr19">朗读补充例句 '+(i+1)+'</span>',"say(use28['"+x.id+"']["+i+"][0])",'audio')+
  '</div><div class="zh">'+escape17(zh)+'</div></div>').join('')
}
function learnCard19(x,detail){
 const title='<div class="vocab19" style="--chars30:'+Math.max(1,x.jp.length)+'"><h1 lang="ja">'+x.jp+'</h1>'+sayBtn19(x,'y',' '+x.y)+'</div>'
 if(!detail)return title+picture19(x)+'<p class="question19">读一读，猜猜词义</p><div lang="ja" class="jpLine">'+hit19(x.ex,x.blank)+sayBtn19(x,'ex','<span class="sr19">朗读例句</span>')+kanaControl19(x)+'</div>'
 const alt=x.book==='n'&&extras[x.i-n3Base],tip=tips19[x.jp]||x.note||''
 const extra=alt&&alt[2]?'<div class="sentence19"><div lang="ja" class="jpLine">'+hit19(alt[2],alt[4])+btn(icon14('sound'),"say(extras["+(x.i-n3Base)+"][2])")+'</div><div class="zh">'+alt[3]+'</div></div>':''
 const coll=x.coll?'<div class="coll19">'+hit19(x.coll,x.jp)+sayBtn19(x,'coll','')+'<div class="zh">'+(['被雨淋湿','衣服晾干','在路上摔倒','迷路','赶上电车','上课迟到','比较两样东西','从中挑选','请教老师','送包裹','收包裹','重写地址'][x.i-n3Base]||coll15[x.i-n3Base-12]||'')+'</div></div>':''
 const wordNet=x.book==='b'?related29(x):x.book==='n'?'<div id="branch15">'+network15(x.i)+'</div>':near19(x)
 const uses=example19(x)+(tip?'<p class="tip19">'+tip+'</p>':'')+extra+moreUses28(x)+(alt&&alt[5]?'<p class="jpLine">'+alt[5]+'</p><div class="zh">'+alt[6]+'</div>':'')
 const tabs=[['用法',uses],['读写',practicePad19(x)]]
 if(wordNet||coll)tabs.push(['相关词',coll+wordNet])
 return '<div class="split19">'+title+picture19(x)+'</div><div class="mean19">'+(alt||x.book==='b'?'<small>'+(alt?alt[0]:x.kind)+'</small>':'')+x.cn+'</div>'+
 '<div class="tabs tabs19">'+tabs.map(([t],i)=>btn(t,'tab19('+i+')',i?'':'current')).join('')+'</div>'+
 tabs.map(([,v],i)=>'<section class="pane19" '+(i?'hidden':'')+'>'+v+'</section>').join('')
}
function sample19(id,opened=false,up='book(1)'){
 Snow23.clear()
 const x=map17[id]
 if(x.i!=null)wi=x.i
 if(!practice17?.preview)sample19.pos=panel.scrollTop||0
 panel.close();trail15=[];if(up!=='return15()')lookup15=null
 goBack17=()=>{
   if(up==='browse15(5)')return browse15(5)
   if(up==='root22')return backRoot22()
   if(up==='book(1)'){book(1);return}
   if(x.k!=null){
     lesson16(x.k)
     const list=page.querySelector('details.all16')
     if(list)list.open=true
     panel.scrollTop=sample19.pos
     return
   }
   return15()
 }
 practice17={preview:true}
 const star=x.book==='b'?star29(x):x.book==='n'?'<button id="fav14" aria-label="收藏" aria-pressed="'+stars.includes(wi)+'" class="'+(stars.includes(wi)?'chosen':'')+'" onclick="star14()">'+icon14('star')+'</button>':''
 reader.innerHTML='<div class="paper"><div class="readerTop">'+back17('exit17()')+'<span>'+books17[x.book]+'　·　试读</span>'+star+'</div><div class="leafText study17">'+learnCard19(x,opened)+'</div><footer><div id="readMsg"></div>'+btn(opened?'再猜一次':'看答案',"sample19('"+id+"',"+!opened+",'"+up+"')",'go')+'</footer></div>'
 if(!reader.open)reader.showModal()
 reader.scrollTop=0
 say(opened?x.ex:x.y)
}
function cue19(x,c){
 let text=c.type===3?'开头是「'+x.y.slice(0,1)+'」':c.type===2?'读作「'+x.y+'」':c.type===0||c.type===4?hit19(x.ex,x.blank):x.ex.replaceAll(x.blank,'（　）')
 return '<div class="cue19">'+picture19(x)+'<span lang="ja">'+text+'</span></div>'
}
function requestCue19(b){
 const s=session17,c=s.queue[0]
 if(s.feedback||!c||c.stage==='see'||s.kind==='exam')return
 c.hinted=true;save17()
 b.hidden=true
 $('cue19').innerHTML=cue19(map17[c.id],c)
 $('cue19').scrollIntoView({block:'nearest'})
}
function spark19(){
 if(Snow23.burst())return
 if(!reader.open||!reader.animate||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
 const sheet=document.createElement('div')
 sheet.className='fire19';sheet.setAttribute('aria-hidden','true')
 reader.append(sheet)
 for(const [x,y] of [[18,24],[78,18],[54,46]]){
  for(let j=0;j<16;j++){
   const f=document.createElement('span'),a=2*Math.PI*j/16,r=(j%2?55:93)
   f.style.cssText='left:'+x+'%;top:'+y+'%;color:'+['#f4ac4b','#b697e4','#ed97ac','#80c1bb'][j%4]
   f.textContent=j%3?'✦':'✧';sheet.append(f)
   f.animate([{opacity:0,transform:'scale(.2)'},{offset:.18,opacity:1},{opacity:0,transform:'translate('+Math.cos(a)*r+'px,'+(Math.sin(a)*r+17)+'px) rotate(125deg) scale(.5)'}],{duration:790,delay:x*2,easing:'ease-out',fill:'both'})
  }
 }
 setTimeout(()=>sheet.remove(),1030)
}
