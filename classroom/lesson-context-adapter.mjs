import {prepareLesson,createLessonConversation} from './lesson-conversation.mjs';
// Match the existing classroom director's {text,steps,index} shape without
// mutating its object, learner identity, progress, speech, or UI ownership.
// Only developer callers with trusted teaching snapshots should use this.
export function createConversationFromDirector({id,product='school',level,subject,topic,lesson}){
 if(!lesson||!Array.isArray(lesson.steps)||!Number.isInteger(lesson.index)||lesson.index<0||lesson.index>=lesson.steps.length)
  throw new TypeError('Invalid director snapshot');
 const prepared=prepareLesson({id,product,level,subject,topic,
  steps:lesson.steps.map((content,index)=>({title:'Step '+(index+1),board:content,explanation:content})),
  summary:lesson.text});
 const session=createLessonConversation(prepared);
 // Reach the original index with the same engine and create an owned checkpoint.
 for(let i=0;i<lesson.index;i++)session.next();
 return session;
}
