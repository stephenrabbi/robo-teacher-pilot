// Offline, low-stakes formative practice. No storage, identity, or remote marking.
const clean=(v,label,max=2000)=>{
 if(typeof v!=='string'||!v.trim()||v.length>max)throw new TypeError('Invalid '+label);
 return v.trim();
};
export function prepareQuestion(raw){
 const id=clean(raw?.id,'question id',120),lessonId=clean(raw.lessonId,'lesson id',120),
 prompt=clean(raw.prompt,'prompt'),feedback=clean(raw.feedback,'feedback'),context=raw.context?clean(raw.context,'context'):null;
 if(!Array.isArray(raw.options)||raw.options.length<2||raw.options.length>6)throw new TypeError('Invalid options');
 const options=raw.options.map(o=>clean(o,'option',500));
 if(new Set(options.map(o=>o.normalize('NFC'))).size!==options.length||
 !Number.isInteger(raw.correct)||raw.correct<0||raw.correct>=options.length)throw new TypeError('Invalid answer key');
 return Object.freeze({id,lessonId,prompt,context,options:Object.freeze(options),correct:raw.correct,feedback});
}
export function createAssessment(questions){
 if(!Array.isArray(questions)||!questions.length||questions.length>100)throw new TypeError('Invalid assessment length');
 const original=questions.map(prepareQuestion);
 if(new Set(original.map(q=>q.id)).size!==original.length)throw new TypeError('Duplicate question id');
 let items=original,position=0,attempts=[],finished=false,revision=0;
 const score=()=>attempts.filter(a=>a.correct).length;
 const view=()=>{
  const q=items[position],attempt=attempts[position]??null;
  return Object.freeze({position,total:items.length,answered:attempts.length,score:score(),finished,revision,
   question:finished?null:Object.freeze({id:q.id,lessonId:q.lessonId,prompt:q.prompt,context:q.context,options:q.options}),attempt});
 };
 return Object.freeze({
  view,
  submit(id,index,expectedRevision){
   if(finished||expectedRevision!==revision||items[position].id!==id||attempts.length!==position||!Number.isInteger(index)||index<0||index>=items[position].options.length)return null;
   const q=items[position],correct=index===q.correct;
   attempts.push(Object.freeze({id:q.id,selected:index,correct,answer:q.options[q.correct],feedback:q.feedback}));revision++;return view();
  },
  next(expectedRevision){if(finished||expectedRevision!==revision||attempts.length!==position+1)return null;
   if(position===items.length-1)finished=true;else position++;revision++;return view()},
  restart({missedOnly=false}={}){
   if(missedOnly&&!finished)return null;
   const next=missedOnly?items.filter((_,i)=>!attempts[i].correct):original;
   if(!next.length)return null;
   items=next;position=0;attempts=[];finished=false;revision++;return view();
  },
  results(){return finished?Object.freeze({score:score(),total:items.length,items:Object.freeze(attempts.map((a,i)=>Object.freeze({...a,prompt:items[i].prompt,context:items[i].context,lessonId:items[i].lessonId})))}):null}
 });
}
