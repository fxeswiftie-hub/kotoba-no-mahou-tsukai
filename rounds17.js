// Calendar days in the student's timezone, so DST never changes a review day.
const Rounds=(()=>{
 const day=(d=new Date())=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)
 const intervals=[1,3,7,14,30]
 function batch(ids,kind,method,mix,tag=''){
   const queue=[]
   if(kind==='learn'||kind==='magic'){
     for(let i=0;i<ids.length;i+=4){
       const block=ids.slice(i,i+4)
       queue.push(...block.map(id=>({id,stage:'see'})))
       const check=mix(block)
       if(check.length>1&&check[0]===block.at(-1))check.push(check.shift())
       queue.push(...check.map(id=>({id,stage:'test'})))
     }
   }else queue.push(...mix(ids).map(id=>({id,stage:kind==='exam'?'exam':'test'})))
   return {ids,kind,method,queue,tag,score:{},wrong:{},seen:{},turns:0,done:[],feedback:null}
 }
 function repeat(s,card,mix){
   // If enough choices remain, always put at least two other words in between.
   const q=s.queue
   if(q.length<2){
     const fill=mix(s.ids.filter(id=>id!==card.id&&s.done.includes(id)&&!q.some(c=>c.id===id)))
     while(fill.length&&q.length<2)q.push({id:fill.pop(),stage:'bridge'})
   }
   // Never retest a card ahead of its first exposure or interrupt another word's explanation.
   let at=0,n=0
   while(at<q.length&&n<2){if(q[at++].stage!=='see')n++}
   q.splice(at,0,{id:card.id,stage:card.stage==='test'?'test':'final',again:true})
 }
 function error(r,t){
   r.wrong=(r.wrong||0)+1;r.error=t;r.clean=0;r.level=0
   if(r.learned)r.due=t
 }
 function pass(r,t,dirty){
   // Retrying on the day of an error can never erase that error from the notebook.
   if(r.error!=null&&r.error<t&&r.cleanDay!==t&&!dirty){
     r.cleanDay=t
     if(++r.clean>=2){delete r.error;delete r.cleanDay}
   }
   if(!r.learned){r.learned=true;r.first=t;r.level=0}
   else if(!dirty&&r.due<=t&&r.pass!==t)r.level=Math.min((r.level||0)+1,intervals.length-1)
   if(dirty||r.error!=null)r.level=0
   if(r.due==null||r.due<=t||dirty)r.due=t+intervals[r.level||0]
   r.pass=t
 }
 function answer(s,log,ok,mix,t=day()){
   if(s.feedback||!s.queue.length)return
   const c=s.queue[0],id=c.id
   if(c.stage==='see')return
   const r=log[id]||={}
   s.queue.shift()
   s.turns++;r.at=Date.now();r.tries=(r.tries||0)+1
   if(!ok){s.wrong[id]=(s.wrong[id]||0)+1;error(r,t);s.score[id]=0}
   else if(!c.hinted)s.score[id]=(s.score[id]||0)+1
   if(s.kind==='exam'){
     s.done.push(id)
     if(ok&&r.learned)pass(r,t,false)
     return
   }
   if(!ok||c.hinted){
     s.done=s.done.filter(i=>i!==id)
     repeat(s,c,mix)
   }else if(c.stage==='final'&&s.score[id]<2)repeat(s,c,mix)
   else if(c.stage==='final'){
     s.done.push(id);pass(r,t,!!s.wrong[id])
   }
   if(!s.queue.length&&!s.finalRound){
     s.finalRound=true
     const order=mix(s.ids)
     if(order.length>1&&order[0]===id)order.push(order.shift())
     s.queue=order.map(id=>({id,stage:'final'}))
   }
   s.feedback={id,ok,stage:c.stage,hinted:!!c.hinted}
 }
 return {batch,day,answer,pass,error}
})()
