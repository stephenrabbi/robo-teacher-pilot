import {prepareLesson} from '../../classroom/lesson-conversation.mjs';
import {lessons as samples} from './lesson-samples.mjs';
import {extendedSamples} from './extended-samples.mjs';
import {breadthSamples} from './breadth-samples.mjs';
import {coreExpansion} from './core-expansion.mjs';
import {electiveExpansion} from './elective-expansion.mjs';
import {nigerianLanguageSamples} from './nigerian-language-samples.mjs';
import {englishTermEntries} from './english-term-drafts.mjs';
import {stemTermEntries} from './stem-term-drafts.mjs';
import {humanitiesTermEntries} from './humanities-term-drafts.mjs';
import {practicalTermEntries} from './practical-term-drafts.mjs';
import {seniorCoreTermEntries} from './senior-core-term-drafts.mjs';
import {wellbeingArtsTermEntries} from './wellbeing-arts-term-drafts.mjs';
import {languageCultureTermEntries} from './language-culture-term-drafts.mjs';
import {subjectOfferings,professionalOfferings,subjectIdFor} from './subject-registry.mjs';
// Vite bundles the static reviewed-source exports. No runtime fetch.
import data from './curriculum-examples.json' with {type:'json'};
const entries=[
 ...[...samples,...extendedSamples,...breadthSamples,...coreExpansion,...electiveExpansion,...nigerianLanguageSamples].map(lesson=>({lesson,source:'original sample',term:null,kind:'sample'})),
 ...[...englishTermEntries,...stemTermEntries,...humanitiesTermEntries,...practicalTermEntries,...seniorCoreTermEntries,...wellbeingArtsTermEntries,...languageCultureTermEntries].map(e=>({lesson:e.lesson,term:e.term,source:'proposed term plan (educator review)',kind:'term draft'})),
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

// Counts are catalogue slots, not percentages of an official syllabus.
export function coverageSummary(levels){
 const rows=levels.flatMap(coverageFor);
 const core=rows.filter(r=>r.subject.group==='Core'), available=r=>r.entries.length>0;
 return Object.freeze({slots:rows.length,withSamples:rows.filter(available).length,pending:rows.filter(r=>!available(r)).length,
  coreSlots:core.length,coreWithSamples:core.filter(available).length,examples:rows.reduce((n,r)=>n+r.entries.length,0)});
}

// Same class and registry subject, but individual Nigerian language choices stay separate.
export function lessonChoicesFor(chosen){
 if(!chosen)return [];
 return catalogue.filter(e=>e.lesson.level===chosen.lesson.level&&e.subjectId===chosen.subjectId&&(chosen.subjectId!=='languages'||e.lesson.subject===chosen.lesson.subject)).map(e=>e.lesson);
}
// At least one term-labelled lesson per registry slot. Not syllabus completeness.
export function termCoverageSummary(levels){
 const terms=['First Term','Second Term','Third Term'];
 const rows=levels.flatMap(level=>coverageFor(level).map(row=>({level,...row})));
 let present=0;
 for(const row of rows)for(const term of terms)if(row.entries.some(e=>e.term===term))present++;
 return Object.freeze({slots:rows.length*terms.length,withDraft:present,pending:rows.length*terms.length-present});
}
