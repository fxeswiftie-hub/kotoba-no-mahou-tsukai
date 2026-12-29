// Shared by the reader, N3 practice and earlier classroom pages.
// A deep link previews the snow theme in the current tab only.
const Snow23=(()=>{
 const key='snow23:'+Learner.id
 let on=false,burstNode=null
 const reduced=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 function apply(value,persist=false){
  on=value
  document.body?.setAttribute('data-season',on?'winter':'garden')
  try{
   if(persist)sessionStorage.removeItem(key)
   else if(['#newyear','#garden','#snow','#snowquiz'].includes(location.hash))sessionStorage.setItem(key,on?'winter':'garden')
  }catch{}
  if(!value)clear()
 }
 function clear(){burstNode?.remove();burstNode=null}
 let theme
 try{theme=vault.homeTheme22}catch{}
 try{theme=sessionStorage.getItem(key)||theme}catch{}
 apply(location.hash==='#garden'?false:['#newyear','#snow','#snowquiz'].includes(location.hash)||theme==='winter')
 function view(kind){
  return '<div class="winterArt23 '+kind+'23" aria-hidden="true"></div>'
 }
 function burst(){
  if(!on)return false
  clear()
  if(!document.body||reduced())return true
  const layer=burstNode=document.createElement('div')
  layer.setAttribute('aria-hidden','true');layer.className='snowBurst23'
  // A manual popover sits above a modal reader without stealing focus.
  if(layer.showPopover)layer.setAttribute('popover','manual')
  const parent=layer.showPopover?document.body:document.querySelector('dialog[open]')||document.body
  parent.append(layer)
  if(layer.showPopover)layer.showPopover()
  layer.innerHTML='<div class="lion23"></div>'
  for(let i=0;i<38;i++){
   const a=i*2.4,r=.18+.38*((i*37%31)/30)
   const p=document.createElement('i')
   p.className=['flake23','star23','petal23'][i%3]
   p.textContent=['❄','✦',''][i%3]
   p.style.cssText='--x23:'+Math.cos(a)*r*100+'vw;--y23:'+Math.sin(a)*r*100+'vh;--d23:'+(i%6)*14+'ms;--s23:'+(13+i%5*4)+'px'
   layer.append(p)
  }
  setTimeout(()=>{if(layer===burstNode)clear()},1050)
  return true
 }
 function flash(b){
  if(!on||!b?.classList)return
  b.classList.add('hit23')
  if(!reduced()){
   const snow=document.createElement('span')
   snow.className='powder23';snow.setAttribute('aria-hidden','true')
   b.append(snow)
  }
 }
 // Save first. A short pause lets the selected button register before repainting.
 function picked(s,index,ok){
  if(!on||s.kind==='exam'||!s.feedback||!ok||index<0)return false
  const node=reader.querySelectorAll('.choice17')[index]
  if(!node?.classList||reduced())return false
  flash(node)
  const f=s.feedback
  reader.querySelectorAll('.choice17').forEach(b=>b.disabled=true)
  save17()
  setTimeout(()=>{
   if(!node.isConnected||!reader.open||session17!==s||s.feedback!==f)return
   paint17();burst()
  },185)
  return true
 }
 return {get active(){return on},apply,clear,burst,flash,picked,view}
})()
window.addEventListener('pagehide',Snow23.clear)
