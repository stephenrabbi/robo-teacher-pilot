import {coverageFor,coverageSummary} from './catalogue.mjs';
import {schoolLevels} from './subject-registry.mjs';
const $=id=>document.getElementById(id);
for(const level of [...schoolLevels,'Adult learning (18+)']){
 const o=document.createElement('option');o.value=level;o.textContent=level;$('level').append(o);
}
const total=coverageSummary(schoolLevels);
$('school-coverage').textContent=total.withSamples+' of '+total.slots+' school class–subject slots have draft content · '+total.coreWithSamples+' of '+total.coreSlots+' core slots · '+total.pending+' pending. This counts slots, not syllabus completion.';
function selectSubjects(){
 const rows=coverageFor($('level').value);$('subject-filter').replaceChildren();
 const all=document.createElement('option');all.value='';all.textContent='All subjects';$('subject-filter').append(all);
 for(const {subject} of rows){const o=document.createElement('option');o.value=subject.id;o.textContent=subject.name;$('subject-filter').append(o)}
 render();
}
function render(){
 const level=$('level').value,rows=coverageFor(level),selected=$('subject-filter').value;
 const {examples:count,withSamples:available,coreSlots,coreWithSamples}=coverageSummary([level]),view=$('coverage-filter').value;
 $('coverage').textContent=available+' of '+rows.length+' listed subject choices have sample content · '+count+' sample lessons / worked examples.'+(coreSlots?' Core: '+coreWithSamples+' of '+coreSlots+'.':'');
 const fragment=document.createDocumentFragment();
 for(const {subject,entries,status} of rows.filter(r=>(!selected||r.subject.id===selected)&&(!view||(view==='available'?r.entries.length:view==='pending'?!r.entries.length:r.subject.group==='Core')))){
  const card=document.createElement('article');card.className='catalogue-card';card.dataset.subject=subject.id;
  const title=document.createElement('h2');title.textContent=subject.name;
  const meta=document.createElement('p');meta.textContent=subject.group+' · '+status;card.append(title,meta);
  if(entries.length){
   const list=document.createElement('ul');
   for(const entry of entries){const li=document.createElement('li'),a=document.createElement('a');a.href='./universal.html?catalogue=1&lesson='+encodeURIComponent(entry.lesson.id);a.textContent=entry.lesson.topic+(entry.term?' · '+entry.term:'')+' ('+entry.kind+')';li.append(a);list.append(li)}
   card.append(list);
  }else{const p=document.createElement('p');p.textContent='Reviewed lesson content not yet available.';card.append(p)}
  fragment.append(card);
 }
 if(!fragment.childNodes.length){const p=document.createElement('p');p.textContent='No subjects match these filters.';fragment.append(p)}$('subjects').replaceChildren(fragment);
}
$('level').onchange=selectSubjects;$('subject-filter').onchange=render;$('coverage-filter').onchange=render;selectSubjects();
