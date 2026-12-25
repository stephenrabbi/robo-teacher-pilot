import {prepareQuestion} from '../../classroom/lesson-assessment.mjs';
import {catalogue} from './catalogue.mjs';
import {nigerianLanguageChoices} from './subject-registry.mjs';
import {mathsPracticeDrafts} from './maths-practice-drafts.mjs';
import {englishTermEntries} from './english-term-drafts.mjs';
import {stemTermEntries} from './stem-term-drafts.mjs';
import {humanitiesTermEntries} from './humanities-term-drafts.mjs';
import {practicalTermEntries} from './practical-term-drafts.mjs';
import {seniorCoreTermEntries} from './senior-core-term-drafts.mjs';
import {wellbeingArtsTermEntries} from './wellbeing-arts-term-drafts.mjs';
import {languageCultureTermEntries} from './language-culture-term-drafts.mjs';
export const termNames=Object.freeze(['First Term','Second Term','Third Term']);
const byLesson=new Map(catalogue.map(e=>[e.lesson.id,e]));
export const assessmentBank=Object.freeze([...mathsPracticeDrafts,...[...englishTermEntries,...stemTermEntries,...humanitiesTermEntries,...practicalTermEntries,...seniorCoreTermEntries,...wellbeingArtsTermEntries,...languageCultureTermEntries].flatMap(e=>e.questions)].map(prepareQuestion));
if(new Set(assessmentBank.map(q=>q.id)).size!==assessmentBank.length||assessmentBank.some(q=>!byLesson.has(q.lessonId)))throw Error('Assessment link validation failed');
export const lessonEntry=id=>byLesson.get(id)??null;
export function questionsForLesson(id){return assessmentBank.filter(q=>q.lessonId===id)}
export function questionsForTerm(level,subjectId,term,language=null){
 if(!termNames.includes(term))return [];
 if(subjectId==='languages'?!nigerianLanguageChoices.includes(language):language!==null)return [];
 return assessmentBank.filter(q=>{const e=byLesson.get(q.lessonId);return e.lesson.product==='school'&&e.lesson.level===level&&e.subjectId===subjectId&&e.term===term&&(!language||e.lesson.subject===language)});
}
export function assessmentFromQuery(params){
 const id=params.get('lesson');
 if(id){
  const entry=lessonEntry(id),questions=questionsForLesson(id);
  return questions.length&&entry?{label:entry.lesson.topic,scope:entry.lesson.level+' · '+entry.lesson.subject,questions,entry}:null;
 }
 const level=params.get('level'),subject=params.get('subject'),term=params.get('term'),questions=questionsForTerm(level,subject,term,params.get('language'));
 if(!questions.length)return null;
 return {label:term+' practice',scope:level+' · '+byLesson.get(questions[0].lessonId).lesson.subject,questions,entry:null};
}
