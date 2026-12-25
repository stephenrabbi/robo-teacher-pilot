import {coverageFor,coverageSummary,termCoverageSummary} from './catalogue.mjs';
import {questionsForLesson,questionsForTerm} from './assessment-bank.mjs';
import {schoolLevels,nigerianLanguageChoices} from './subject-registry.mjs';
const $=id=>document.getElementById(id);
for(const level of [...schoolLevels,'Adult learning (18+)']){
 const o=document.createElement('option');o.value=level;o.textContent=level;$('level').append(o);
}
const total=coverageSummary(schoolLevels),termCoverage=termCoverageSummary(schoolLevels);
$('school-coverage').textContent=total.withSamples+' of '+total.slots+' school class–subject slots have draft content · '+total.coreWithSamples+' of '+total.coreSlots+' core slots · '+total.pending+' pending. This counts slots, not syllabus completion.';
$('term-coverage').textContent=termCoverage.withDraft+' of '+termCoverage.slots+' class–subject–term planning cells have at least one term-labelled example. Nigerian language is a choice; full syllabus coverage and educator approval remain pending.';
function selectSubjects(){
 const rows=coverageFor($('level').value);$('subject-filter').replaceChildren();
 const all=document.createElement('option');all.value='';all.textContent='All subjects';$('subject-filter').append(all);
 for(const {subject} of rows){const o=document.createElement('option');o.value=subject.id;o.textContent=subject.name;$('subject-filter').append(o)}
 render();
}
function render(){
 const level=$('level').value,rows=coverageFor(level),selected=$('subject-filter').value,term=$('term-filter').value;
 const {examples:count,withSamples:available,coreSlots,coreWithSamples}=coverageSummary([level]),view=$('coverage-filter').value;
 $('coverage').textContent=available+' of '+rows.length+' listed subject choices have sample content · '+count+' sample lessons / worked examples.'+(coreSlots?' Core: '+coreWithSamples+' of '+coreSlots+'.':'');
 if(term)$('coverage').textContent+=' Filter: '+(term==='unassigned'?'unassigned drafts':term)+'.';
 const fragment=document.createDocumentFragment();
 for(const {subject,entries,status} of rows.filter(r=>(!selected||r.subject.id===selected)&&(!view||(view==='available'?r.entries.length:view==='pending'?!r.entries.length:r.subject.group==='Core')))){
  const filtered=entries.filter(e=>!term||(term==='unassigned'?!e.term:e.term===term));
  if(term&&!filtered.length)continue;
  const card=document.createElement('article');card.className='catalogue-card';card.dataset.subject=subject.id;
  const title=document.createElement('h2');title.textContent=subject.name;
  const meta=document.createElement('p');meta.textContent=subject.group+' · '+status;card.append(title,meta);
  if(filtered.length){
   const list=document.createElement('ul');
   for(const entry of filtered){const li=document.createElement('li'),a=document.createElement('a');a.href='./universal.html?catalogue=1&lesson='+encodeURIComponent(entry.lesson.id);a.textContent=entry.lesson.topic+(entry.term?' · '+entry.term:'')+' ('+entry.kind+')';li.append(a);const questions=questionsForLesson(entry.lesson.id);if(questions.length){const practice=document.createElement('a');practice.href='./assessment.html?lesson='+encodeURIComponent(entry.lesson.id);practice.textContent='Practice ('+questions.length+')';practice.setAttribute('aria-label','Practice '+entry.lesson.topic);li.append(' · ',practice)}list.append(li)}
   card.append(list);
   const languages=subject.id==='languages'?nigerianLanguageChoices:[null];
   for(const language of languages){
    const termQuestions=questionsForTerm(level,subject.id,term,language);
    if(termQuestions.length){
     const a=document.createElement('a'),params=new URLSearchParams({level,subject:subject.id,term});
     if(language)params.set('language',language);
     a.href='./assessment.html?'+params;
     a.textContent=language?'Practise '+language+' ('+termQuestions.length+' questions)':'Practise this term ('+termQuestions.length+' questions)';
     const p=document.createElement('p');p.append(a);card.append(p)
    }
   }
  }else{const p=document.createElement('p');p.textContent='Reviewed lesson content not yet available.';card.append(p)}
  fragment.append(card);
 }
 if(!fragment.childNodes.length){const p=document.createElement('p');p.textContent='No subjects match these filters.';fragment.append(p)}$('subjects').replaceChildren(fragment);
}
$('level').onchange=selectSubjects;$('subject-filter').onchange=render;$('coverage-filter').onchange=render;$('term-filter').onchange=render;selectSubjects();
