// Images are requested only inside the room or the illustrated collection.
function kiGroup30(){return rootGroups22.find(g=>g.key==='気')}
function resident30(){
 const g=kiGroup30()
 return !!g && lit22(g)===g.items.length
}

// The first sentence stays the same as the learner's listening ability grows.
// Each line is [what the player sees, a sound or fragment, Japanese, meaning].
const friends31=[
 {name:'小火',symbol:'火',number:'03',info:'最爱藏进灯笼。嘴上总说是自己怕冷，天一黑，偏偏把最暖的一角让给你。',
 lines:[
 ['小火往前蹿了半寸，又缩回书脊。','ぱちっ… あい…','ずっと、君に会いたかった。','一直都很想见你。'],
 ['有一点光从你指缝间透出来。','…て、つめ…','手、冷たいね。こっちにおいで。','手好凉呀。来我这边。'],
 ['它把你的杯子往炉边推了推。','さめ…','冷めちゃうよ。早く飲んで。','快喝，要凉了。'],
 ['一团暖色从被角里钻了出来。','…ぼくが…','僕が寒いだけだよ。ちょっと、詰めて。','是我自己冷啦。给我挪点儿地方。'],
 ['每落一滴雨，火苗就矮一点。','…へいき…','平気だよ。ほら、まだあったかいでしょ。','没事啦。你摸，还是暖的吧。'],
 ['它拿小火星在书角上点了个点。','…よめた…','さっきの、読めたね。僕も聞いてた。','刚才那个，你读出来了。我也听见啦。'],
 ['灯笼里轻轻响了一声。','…ここ…','ここだよ。こっち、こっち！','在这儿呢。看这边，这边！'],
 ['小火把尾巴藏到了背后。','…も、もう…','もう、くすぐったいってば！','好啦，都说了好痒！'],
 ['它安静地挨着你的袖口。','…となり…','じゃ、隣にいるね。','那，我就在你旁边。'],
 ['小火忽明忽暗，像憋着笑。','…いいこと…','何かいいこと、あった？　僕も、ひとつあるよ。','遇到好事了？我也有一件。'],
 ['一小团光绕着灯芯打了个圈。','…すき…','この明るさ、好きだったよね。','你喜欢这么亮，对吧。'],
 ['它把那团火拢成一小颗。','…ちいさく…','今日は小さくしておくね。','今天我就把火调小点。']
 ]},
 {name:'水灵',symbol:'水',number:'04',info:'把落进池子里的声音悄悄存起来。偶尔会顺着倒影游进茶杯，或是你正在读的那一页。',
 lines:[
 ['它衔来一颗水珠，轻轻放在你手心。','ぽつん… あめ…','最初の雨粒、君にあげる。','第一滴雨，送给你。'],
 ['一串小泡泡在水下亮了一会儿。','…しずか…','静かだね。水の音、聞こえる？','好安静啊。听得到水声吗？'],
 ['水灵在一圈圈倒影里游过。','…つき…','ほら、月が二つ。ひとつは池の中。','看，两个月亮。一个在池子里。'],
 ['小鱼游到了书页上，一动不动。','…しおり…','ここまで読んだね。私、しおりになるよ。','读到这儿了呢。我来当书签吧。'],
 ['水灵追着雨点，在荷叶间绕圈。','…あめ…','雨の日はね、池が空まで続くの。','下雨的日子，池塘一直连到天上。'],
 ['它从茶杯边缘悄悄探出头来。','…いい、かおり…','ふわっと、いい香り。春みたい。','一阵淡淡的香气。像春天一样。'],
 ['它用尾尖在水面画了一个圆。','…ゆっくり…','ゆっくりでいいよ。一緒に浮かんでいよう。','慢慢来就好。我们一起漂一会儿吧。'],
 ['细小的涟漪从脚边一圈圈散开。','…もう、いちど…','もう一度、足を入れてみて。','再把脚伸进来试试。'],
 ['水灵摆摆尾巴，水面就平了。','…ここ…','ここにいるよ。何も話さなくていいよ。','我在这儿。什么都不用说。'],
 ['水面上浮起一片小小的彩虹。','…きらきら…','笑うと、水まできらきらするね。','你一笑，连水也闪起光来。'],
 ['它绕着船，游了一圈又一圈。','…ふね…','この舟、覚えてる？　まだ浮かんでるよ。','记得这条小船吗？它还漂着呢。'],
 ['它把尾巴垂在荷叶边，等着什么。','…また…','また一緒に、雨の音を聞こうね。','等会儿再一起听雨吧。']
 ]},
 {name:'薄荷铃',symbol:'気',number:'02',info:'薄得几乎看不见。听见风铃，或是书页自己翻了面，多半就是她来过。她总爱把旅途中的叶子带回来。',
 lines:[
 ['明明没有风，一片叶子落到你膝头。','さらり… おみやげ…','お土産だよ！　一番きれいな葉っぱ。','给你带的礼物！最好看的那片叶子。'],
 ['两页纸同时翻了过去。','…さき…','先に読んじゃった。続き、聞きたい？','我先看完啦。想听后面的故事吗？'],
 ['檐下的风铃突然响了两下。','…きぶん…','ねえ、今日の気分は何色？','欸，今天的心情是什么颜色？'],
 ['她的尾巴打了一个结。','…しっけ…','湿気でしっぽがくるくる！　見て見て！','潮气把尾巴弄卷啦！快看快看！'],
 ['树梢抖下一点碎金。','…きおん…','気温が上がったよ。日なた、見つけた！','气温升高了。我找到向阳的地方啦！'],
 ['有片叶子摇摇晃晃地停在眼前。','…つかまえて…','ほらほら、捕まえてごらん！','来呀来呀，试试看能不能抓到！'],
 ['她把星光轻轻推到云边。','…みた…','今の、見た？　あっ、もう一つ！','刚才的看到了吗？啊，又一颗！'],
 ['风悄悄地翻过围墙。','…そら…','空の向こうから、いい匂いがするよ。','从天空的另一边飘来了好闻的味道。'],
 ['她用小叶子盖住了铃舌。','…そっと…','今日は、そっと吹くね。','今天我会轻轻地吹。'],
 ['树影跳起来，像在拍手。','…もういっかい…','やったね！　もう一回、聞かせて！','太棒啦！再讲给我听一遍！'],
 ['一阵风把三片熟悉的叶子送回来。','…あのひ…','あの日の葉っぱ、まだ持ってるよ！','那天的叶子，我还留着呢！'],
 ['她贴着门缝转了两圈。','…ただいま…','ただいま！　あれ、言うのはそっちか！','我回来啦！哎呀，这句好像该你说呢！']
 ]}
]
const spiritArt31=i=>'<i aria-hidden="true" class="sprite31 s31-'+(i+3)+'"></i>'
function spiritTile31(i,full=false){
 const f=friends31[i]
 return btn(spiritArt31(i)+'<small>'+(full?'気 · 薄荷铃　'+(resident30()?'已入住':'来访中')+'　›':f.number+'　'+f.name)+'</small>','spirit30('+(full?1:0)+','+i+')',full?'kin30':'ki30')
}
function kiTile30(full=false){return spiritTile31(2,full)}
function spirit30(from=0,i=2){
 const group=kiGroup30(),met=resident30(),f=friends31[i]
 const origin=from===2?'home()':from===1?'backRoot22()':'catalog(0,catalogUp22)'
 const when=json17('room30',{}).met?.[i]
 show(archiveHeader22(false)+'<section class="spirit30"><small>单词精灵　/　No. 0'+f.number+'</small>'+
 '<div class="wind30">'+spiritArt31(i)+'</div><h2>'+f.name+'</h2><div>'+f.symbol+'　·　'+
 (i===2&&!met?'来访的气灵':i===2?'已入住栖灵居':i===1?'住在荷花池':'住在临水书湾')+'</div>'+
 '<p>'+f.info+'</p><small>'+(i===2&&!met?'学会「気」字组，邀请她入住。':when?'初见于 '+escape17(when):'在栖灵居里点点它，听听第一句话。')+'</small></section>'+
 (i===2?btn('「気」字组　'+lit22(group)+' / '+group.items.length+'　›','visitKi30('+from+')',met?'':'primary'):'')+
 btn('去小屋找'+f.name,'enterRoom30('+i+')',i!==2||met?'primary':''),origin)
}
function visitKi30(from){
 catalogUp22=from===2?'home()':from===1?'close17()':'catalog(0)'
 openRoot22(rootGroups22.indexOf(kiGroup30()))
}
function listening31(n){return n>=12?2:n>=3?1:0}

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

