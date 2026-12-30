// The blank sheet has its own render path. It never requests questions or answers.
function paper17(fromRecords=false, custom=false){
 paperFrom17=fromRecords?'book(2)':"setup17('exam')"
 paperList17=[];paperDraw17=[]
 const mode='<div class="sheetMode28">'+['空白练习纸','从记录出题'].map((t,i)=>
   '<button aria-pressed="'+(+custom===i)+'" onclick="paper17('+fromRecords+','+!!i+')">'+t+'</button>').join('')+'</div>'
 const amount=select17('amount17',custom?'最多题量':'每页格数',[8,12,16,20,24].map(n=>[n,n+(custom?' 题':' 格')]),custom?12:20,custom?'paperPick17()':'drawSheet17(false,true)')
 const options=custom?
   select17('topic17','练习内容',[['both','单词与文法'],['word','全部单词'],['b','N2 单词'],['grammar','N3 文法']],'both','paperPool17()')+
   select17('from17','抽题范围',[['learned','已学内容'],['wrong','错题本']],'learned','paperPool17()')+amount+
   '<div class="pick28"><details class="log17"><summary>手选题目</summary>'+btn('清空勾选','clearSelection17()')+'<div class="scroll17" id="manual17"></div></details>'+btn('随机换题','paperPick17()')+'</div><p class="note17" id="ready17" role="status"></p>':amount
 show(header17('A4 自测单','ことばの魔法使い　/　纸上练习')+mode+options+'<div id="preview17"></div>',paperFrom17)
 if(custom)paperPool17()
 else drawSheet17(false,true)
}

function drawSheet17(key=false,blank=false){
 if(!blank&&!paperDraw17.length){$('ready17').textContent='请先选择有学习记录的内容。';return}
 const el=$('preview17'),total=blank?(+$('amount17').value||20):paperDraw17.length
 const title=blank?'空白练习纸':key?'参考答案':'阶段自测'
 el.innerHTML='<div class="actions28">'+btn('保存 PDF','pdf28()','primary')+
   '<a id="dl17" download="云上词书_'+title+'.png">存为图片</a>'+btn('打印','printSheet17()')+'</div>'+
   (blank?'':'<div class="edition28"><b>当前为'+(key?'答案页':'试题页')+'</b>'+btn(key?'回到试题':'查看答案','drawSheet17('+!key+')')+'</div>')+
   '<canvas id="canvas17" width="2480" height="3508" aria-label="'+title+'，A4 双栏，共 '+total+' 项"></canvas>'
 const canvas=$('canvas17'),ctx=canvas.getContext('2d')
 ctx.scale(2,2)
 const winter=Snow23.active
 const ink=winter?'#2e465f':'#423957',tone=winter?'#50749d':'#74589d',rule=winter?'#aac3d9':'#c5b7d8'
 const gold='#b78948',font='"PingFang SC","Hiragino Sans","Yu Gothic","Microsoft Yahei",sans-serif'
 function line(x,y,u,v,c=rule,w=1.3){
  ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
 }
 function txt(str,x,y,size=21,color=ink,bold=400,width=990){
  ctx.fillStyle=color;ctx.font=bold+' '+size+'px '+font;ctx.fillText(str,x,y,width)
 }
 function star(x,y,r,color=gold){
  ctx.fillStyle=color;ctx.beginPath()
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,d=i%2?r/4:r;ctx.lineTo(x+Math.sin(a)*d,y+Math.cos(a)*d)
  }
  ctx.closePath();ctx.fill()
 }
 function petal(x,y,w,h,a,c){
  ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,w,h,a,0,Math.PI*2);ctx.fill()
 }
 function flowers(x,y,scale){
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale)
  const colors=winter?['#b2cce0','#8ea6cb','#d2dfef','#95bad8']:['#c5afe4','#9d84c6','#e7d6f5','#b2a0db']
  for(let i=0;i<6;i++){
   const u=-i*43,v=Math.sin(i*.94)*10
   if(i<5)line(u,v,u-43,Math.sin((i+1)*.94)*10,'#8ca294',1.7)
   const n=[5,10,6,3,7,4][i]
   line(u,v,u-13,v+n*10,'#89a48e',1.4)
   petal(u-20,v+9,6,16,1.07,'#9daf97')
   petal(u-27,v-5,6,14,-1.07,'#bec9b1')
   for(let j=0;j<n;j++){
    const dx=u-1.4*j,dy=v+20+9*j
    petal(dx+(j%2?6:-6),dy,7-j*.38,11-j*.42,j%2?-.64:.64,colors[(i+j)%4])
    if(j<n-2)petal(dx+(j%2?-6:6),dy-3,5,9,j%2?.64:-.64,colors[(i+j+1)%4])
   }
  }
  ctx.restore()
 }
 ctx.fillStyle='#fff';ctx.fillRect(0,0,1240,1754)
 ctx.strokeStyle=rule;ctx.lineWidth=1.5;ctx.strokeRect(58,58,1124,1638)
 star(59,58,12);star(1181,58,12);star(59,1696,12);star(1181,1696,12)
 flowers(1152,77,1.17)
 star(810,144,12);star(845,118,6);star(1103,221,7)
 txt('ことばの魔法使い',100,117,22,tone,500)
 line(305,110,420,110);star(433,110,7)
 txt(key?'日语阶段自测  ·  参考答案':'日语阶段自测',96,183,46,ink,700)
 txt('姓名',100,258);line(165,263,388,263)
 txt('日期',463,258);line(527,263,773,263)
 txt('得分',858,258);line(920,263,1033,263);txt('/  '+total,1050,258,22,tone,500)
 line(98,297,1142,297,tone,1.6)
 const hint=blank?'范围':key?'按题号核对。方框里标记还想再练的题。':
   [paperDraw17.some(t=>t.kind==='单词')?'单词写读音和中文意思，纯假名词只写中文':'',paperDraw17.some(t=>t.kind==='文法')?'文法写核心用法':''].filter(Boolean).join('。')+'。'
 txt(hint,100,351,21,tone,500,814)
 if(blank)line(164,356,823,356)
 ctx.strokeStyle=tone;ctx.strokeRect(992,332,19,19);txt('需要再练',1027,350,20,tone)
 const rows=Math.ceil(total/2),top=397,h=Math.min(176,1080/rows)
 const bottom=top+h*rows
 line(620,top-6,620,bottom-5)
 for(let j=0;j<total;j++){
   const x=j<rows?100:656,y=top+(j%rows)*h
   txt(num16(j),x,y+27,22,tone,600)
   ctx.strokeStyle=rule;ctx.lineWidth=1.7;ctx.strokeRect(x+464,y+9,20,20)
   if(!blank){
    const item=paperDraw17[j]
    txt(item.q,x+52,y+29,25,ink,600,387)
    if(key){
     const chars=Array.from(String(item.a))
     const lines=Math.ceil(chars.length/21)
     const dy=Math.min(27,(h-38)/lines)
     for(let i=0;i<lines;i++){
      txt(chars.slice(i*21,i*21+21).join(''),x+52,y+31+(i+1)*dy,Math.min(20,dy*.91),tone,400,430)
     }
    }
   }
   if(!key&&h>=122)line(x+51,y+h*.5,x+484,y+h*.5,rule,1)
   line(x+51,y+h-19,x+484,y+h-19,key?rule:'#a09aaa',1.25)
 }
 const foot=bottom+42
 star(111,foot-8,11);txt(key?'讲评笔记':'错题订正',138,foot,23,tone,600)
 line(258,foot-7,1141,foot-7)
 for(let y=foot+57;y<1617;y+=74)line(102,y,1138,y)
 txt('复测日期',103,1652,20,tone);line(203,1655,420,1655)
 star(579,1644,5);star(620,1644,12);star(661,1644,5)
 txt('已掌握',840,1652,20,tone);line(921,1655,1065,1655);txt('题',1082,1652,20,tone)
 $('dl17').href=canvas.toDataURL('image/png')
}

// One A4 page, embedded as a 300 dpi image so Japanese glyphs travel with the printout.
function pdf28(){
 const img=Uint8Array.from(atob($('canvas17').toDataURL('image/jpeg',.965).split(',')[1]),c=>c.charCodeAt(0))
 const parts=[],pos=[0]
 let n=0
 const write=data=>{parts.push(data);n+=data.length}
 const object=(i,data)=>{pos[i]=n;write(i+' 0 obj\n'+data)}
 write('%PDF-1.4\n')
 object(1,'<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
 object(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n')
 object(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.276 841.89] /Resources << /XObject << /PageImage 4 0 R >> >> /Contents 5 0 R >>\nendobj\n')
 object(4,'<< /Type /XObject /Subtype /Image /Width 2480 /Height 3508 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n')
 write(img);write('\nendstream\nendobj\n')
 const paint='q\n595.276 0 0 841.89 0 0 cm\n/PageImage Do\nQ\n'
 object(5,'<< /Length '+paint.length+' >>\nstream\n'+paint+'endstream\nendobj\n')
 const xref=n
 write('xref\n0 6\n0000000000 65535 f \n')
 for(let i=1;i<=5;i++)write(String(pos[i]).padStart(10,'0')+' 00000 n \n')
 write('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n')
 const a=document.createElement('a')
 const url=URL.createObjectURL(new Blob(parts,{type:'application/pdf'}))
 a.href=url;a.download=$('dl17').download.replace(/\.png$/,'.pdf')
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),90000)
}

function printSheet17(){
 const pic=new Image();pic.id='print17'
 const pos=panel.scrollTop
 document.getElementById('print17')?.remove()
 pic.onload=()=>{
   const done=()=>{pic.remove();if(!panel.open)panel.showModal();panel.scrollTop=pos}
   window.addEventListener('afterprint',done,{once:true})
   panel.close();window.print()
 }
 document.body.append(pic)
 pic.src=$('canvas17').toDataURL()
}
