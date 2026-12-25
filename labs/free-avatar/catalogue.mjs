import {prepareLesson} from '../../classroom/lesson-conversation.mjs';
import {lessons as samples} from './lesson-samples.mjs';
import {extendedSamples} from './extended-samples.mjs';
import {breadthSamples} from './breadth-samples.mjs';
import {subjectOfferings,professionalOfferings,subjectIdFor} from './subject-registry.mjs';
// Vite bundles the static reviewed-source exports. No runtime fetch.
import data from './curriculum-examples.json' with {type:'json'};
const entries=[
 ...[...samples,...extendedSamples,...breadthSamples].map(lesson=>({lesson,source:'original sample',term:null,kind:'sample'})),
 ...data.lessons.map(raw=>({lesson:prepareLesson(raw),term:raw.term,source:'existing practice generator',kind:'worked example'}))
].map(entry=>Object.freeze({...entry,subjectId:subjectIdFor(entry.lesson)}));
export const catalogue=Object.freeze(entries);
export function subjectsFor(level){
 return level==='Adult learning (18+)'?professionalOfferings:(subjectOfferings[level]??[]);
}
export function coverageFor(level){
 return subjectsFor(level).map(subject=>{
  const matches=catalogue.filter(e=>e.lesson.level===level&&e.subjectId===subject.id);
  return {subject,entries:matches,status:matches.some(e=>e.kind==='worked example')?'worked examples':matches.length?'sample lesson':'content pending'};
 });
}
