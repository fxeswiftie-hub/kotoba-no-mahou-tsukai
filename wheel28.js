// Keep native selects as the source of truth and as a no-enhancement fallback.
function wheels28(){
 const host=$('picker28')
 if(!host?.querySelectorAll||!$('method17')?.options)return
 host.querySelectorAll('.wheel28').forEach(el=>el.remove())
 for(const id of ['method17','size17']){
  const select=$(id),label=select.parentElement
  const options=Array.from(select.options,o=>o.textContent)
  if(!options.length)continue
  const el=document.createElement('div')
  el.className='wheel28'
  el.tabIndex=0
  el.setAttribute('role','spinbutton')
  el.setAttribute('aria-label',id==='method17'?'背诵方式':'每组数量')
  el.setAttribute('aria-valuemin',1)
  el.setAttribute('aria-valuemax',options.length)
  const count=options.length
  el.innerHTML=Array.from({length:count*3},(_,i)=>'<div aria-hidden="true">'+escape17(options[i%count])+'</div>').join('')
  label.hidden=true
  label.after(el)
  const rows=Array.from(el.children)
  const height=()=>rows[0].offsetHeight||44
  let current=count+Math.max(0,select.selectedIndex), timer,drag
  function sync(index){
   index=Math.max(0,Math.min(rows.length-1,index))
   current=index
   rows.forEach((r,i)=>r.classList.toggle('on28',i===current))
   const n=index%count
   el.setAttribute('aria-valuenow',n+1)
   el.setAttribute('aria-valuetext',options[n])
   if(select.selectedIndex!==n){select.selectedIndex=n;poolInfo17()}
  }
  function snap(n){
   current=count+(n%count+count)%count
   el.scrollTop=current*height()
   sync(current)
  }
  function target(n){
   n=Math.max(0,Math.min(rows.length-1,n))
   el.scrollTo({top:n*height(),behavior:window.matchMedia?.('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
  }
  function settle(){
   if(drag||!el.isConnected)return
   const n=Math.round(el.scrollTop/height())
   if(n<count||n>=2*count)snap(n)
   else sync(n)
  }
  el.onscroll=()=>{
   sync(Math.round(el.scrollTop/height()))
   clearTimeout(timer);timer=setTimeout(settle,160)
  }
  el.onkeydown=e=>{
   const n={ArrowUp:current-1,ArrowDown:current+1,Home:count,End:count*2-1,PageUp:current-3,PageDown:current+3}[e.key]
   if(n==null)return
   e.preventDefault();snap(n)
  }
  el.onpointerdown=e=>{
   if(e.pointerType!=='mouse'||e.button)return
   el.setPointerCapture(e.pointerId)
   drag={y:e.clientY,top:el.scrollTop,dist:0}
  }
  el.onpointermove=e=>{
   if(!drag)return
   const diff=drag.y-e.clientY
   if(Math.abs(diff)>3||drag.dist){
    el.style.scrollSnapType='none'
    drag.dist=1;el.scrollTop=drag.top+diff
   }
  }
  let moved=false
  el.onpointercancel=el.onpointerup=()=>{
   if(!drag)return
   moved=drag.dist;drag=null;el.style.scrollSnapType=''
   if(moved)target(Math.round(el.scrollTop/height()))
  }
  el.onclick=e=>{
   if(moved){moved=false;return}
   target(Math.round((el.scrollTop+e.clientY-el.getBoundingClientRect().top)/height()-1.5))
  }
  let last=0,delta=0
  el.addEventListener('wheel',e=>{
   if(e.ctrlKey||!e.deltaY)return
   e.preventDefault()
   const now=Date.now()
   if(now-last>140||delta*e.deltaY<0)delta=0
   delta+=e.deltaY*(e.deltaMode===1?16:1)
   if(Math.abs(delta)>=25&&now-last>65){
    last=now;target(current+Math.sign(delta));delta=0
   }
  },{passive:false})
  snap(current)
 }
}
function wheelFields28(learn,review,exam){
 const n=review?30:12
 return '<div class="columns28" aria-hidden="true"><span>方式</span><span>每组</span></div><div id="picker28">'+
 select17('method17','方式',modes17.slice(0,6).map((v,i)=>[i,v]),0,'poolInfo17()')+
 select17('size17','每组',[5,10,12,15,20,30].map(i=>[i,i+(exam?' 题':' 词')]),n,'poolInfo17()')+'</div>'
}
