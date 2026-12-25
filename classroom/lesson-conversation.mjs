// Subject-neutral, offline core. Callers supply reviewed lesson content; no network,
// storage, audio generation, learner identity, or automatic publication.
export const normaliseQuestion=value=>String(value??'').normalize('NFKC').toLowerCase()
 .replace(/[−–]/g,'-').replace(/[?!.,]/g,'').replace(/\s+/g,' ').trim()
 .replace(/^(please |teacher |robo teacher )+/,'').replace(/ please$/,'');
const text=(v,label,max=2000)=>{
 if(typeof v!=='string'||!v.trim()||v.length>max)throw new TypeError('Invalid '+label);
 return v.trim();
};
export function prepareLesson(data){
 if(!data||!['school','professional'].includes(data.product))throw new TypeError('Invalid product');
 const id=text(data.id,'lesson id',100),subject=text(data.subject,'subject',100),level=text(data.level,'level',100),topic=text(data.topic,'topic',160);
 if(data.product==='school'&&!['JSS1','JSS2','JSS3','SS1','SS2','SS3'].includes(level))throw new TypeError('Invalid school level');
 if(!Array.isArray(data.steps)||!data.steps.length||data.steps.length>50)throw new TypeError('Invalid lesson steps');
 const steps=data.steps.map((s,i)=>Object.freeze({title:text(s.title,'step title',160),board:text(s.board,'step board'),explanation:text(s.explanation,'step explanation'),example:s.example?text(s.example,'example'):null,index:i}));
 const entries=new Map();
 for(const q of data.questions??[]){
  if(!Array.isArray(q.aliases)||!q.aliases.length)throw new TypeError('Missing aliases');
  const answer=Object.freeze({kind:'lesson-answer',board:text(q.board,'answer board'),text:text(q.text,'answer'),clip:q.clip?text(q.clip,'recording key',80):null});
  for(const alias of q.aliases){
   const key=normaliseQuestion(text(alias,'question',180));
   if(!key||entries.has(key))throw new TypeError('Duplicate or empty question');
   entries.set(key,answer);
  }
 }
 const summary=text(data.summary,'summary');
 return Object.freeze({id,product:data.product,subject,level,topic,steps:Object.freeze(steps),summary,
  lookup:question=>entries.get(question),suggestions:Object.freeze([...entries.keys()].slice(0,3))});
}
export function answerLessonQuestion(lesson,index,question){
 const step=lesson.steps[index];
 if(!step)throw new RangeError('Invalid lesson position');
 const q=normaliseQuestion(question);
 const specific=lesson.lookup(q);
 if(specific)return specific;
 const result=(board,text,kind='lesson-answer')=>({kind,board,text,clip:null});
 if(['explain this','explain again','explain this step','i dont understand','i don’t understand','repeat this step','repeat'].includes(q))
  return result(step.board,step.explanation);
 if(['give me an example','give an example','show an example','example'].includes(q)&&step.example)
  return result(step.board,step.example);
 if(['what is the next step','what comes next','what do we do next'].includes(q)){
  const next=lesson.steps[index+1];
  return next?result(next.board,next.explanation):result(step.board,'This is the final step. '+lesson.summary);
 }
 if(['summarise the lesson','summarize the lesson','what have we learned','summary'].includes(q))
  return result(lesson.topic,lesson.summary);
 return result(null,'I do not have a reviewed answer for that question in this lesson. Try “Explain this step”, “Give me an example”, or “Summarise the lesson”.','unsupported');
}
// An interruption owns its exact immutable lesson, step and board; switching
// lessons invalidates the interruption, so an old answer cannot restore it.
export function createLessonConversation(initial){
 let lesson=initial,position=0,checkpoint=null,phase='teaching',revision=0;
 const view=()=>Object.freeze({lessonId:lesson.id,product:lesson.product,subject:lesson.subject,level:lesson.level,topic:lesson.topic,position,phase,revision,step:lesson.steps[position]});
 return Object.freeze({
  view,
  switchLesson(next){lesson=next;position=0;checkpoint=null;phase='teaching';revision++;return view()},
  next(){if(phase!=='teaching')return view();if(position<lesson.steps.length-1)position++;else phase='complete';return view()},
  interrupt(){if(phase!=='teaching')return null;checkpoint=Object.freeze({lessonId:lesson.id,position,revision:++revision});phase='interrupted';return checkpoint},
  ask(owner,question){if(phase!=='interrupted'||owner!==checkpoint)return null;return answerLessonQuestion(lesson,position,question)},
  resume(owner){if(phase!=='interrupted'||owner!==checkpoint)return null;position=checkpoint.position;checkpoint=null;phase='teaching';return view()},
  reset(){position=0;checkpoint=null;phase='teaching';revision++;return view()}
 });
}
