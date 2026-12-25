import {catalogue,termCoverageSummary} from './catalogue.mjs';
import {schoolLevels,subjectOfferings,nigerianLanguageChoices} from './subject-registry.mjs';
import {questionsForLesson} from './assessment-bank.mjs';
import {createLessonConversation} from '../../classroom/lesson-conversation.mjs';
import {createAssessment} from '../../classroom/lesson-assessment.mjs';
export const levels=schoolLevels;
export const termCoverage=termCoverageSummary(schoolLevels);
export const languages=nigerianLanguageChoices;
export const subjects=level=>schoolLevels.includes(level)?subjectOfferings[level]:[];
export function schoolEntries(level,subject,term,language=null){
 if(!subjects(level).some(s=>s.id===subject)||!['First Term','Second Term','Third Term',''].includes(term))return [];
 if(subject==='languages'?!languages.includes(language):language!==null)return [];
 return catalogue.filter(e=>e.lesson.product==='school'&&e.lesson.level===level&&e.subjectId===subject&&(!term||e.term===term)&&(!language||e.lesson.subject===language));
}
export function openSchoolLesson(id){
 const entry=catalogue.find(e=>e.lesson.id===id&&e.lesson.product==='school');
 if(!entry)return null;
 const questions=questionsForLesson(id);
 return {entry,session:createLessonConversation(entry.lesson),practice:()=>questions.length?createAssessment(questions):null,questionCount:questions.length};
}
