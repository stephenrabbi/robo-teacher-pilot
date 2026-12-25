// NERDC approved offerings notice, 8 September 2025, pp. 2–3.
// https://www.nerdc.gov.ng/content_manager/Press%20Release%20On%20New%20FG%20Curriculum.pdf
// Names/categories only. The notice describes phased implementation and subject
// choices; these are planning slots, not lessons or an assertion of availability.
const subject=(id,name,group)=>Object.freeze({id,name,group});
const trades=[
 ['solar','Solar photovoltaic installation and maintenance'],['fashion','Fashion design and garment making'],
 ['livestock','Livestock farming'],['beauty','Beauty and cosmetology'],['repairs','Computer hardware and GSM repairs'],
 ['horticulture','Horticulture and crop production']
].map(([id,name])=>subject(id,name,'Trade choice'));
const junior=[
 subject('english','English Studies','Core'),subject('maths','Mathematics','Core'),subject('languages','Nigerian Languages','Language choice'),
 subject('science','Intermediate Science','Core'),subject('pe','Physical & Health Education','Core'),subject('digital','Digital Technologies','Core'),
 subject('crs','Christian Religious Studies','Religion choice'),subject('islam','Islamic Studies','Religion choice'),
 subject('history','Nigerian History','Core'),subject('citizenship','Social and Citizenship Studies','Core'),subject('creative','Cultural & Creative Arts','Core'),
 ...trades,subject('business','Business Studies','Core'),subject('french','French','Optional'),subject('arabic','Arabic','Optional')
];
const senior=[
 subject('english','English Language','Core'),subject('maths','General Mathematics','Core'),subject('citizenship','Citizenship and Heritage Studies','Core'),subject('digital','Digital Technologies','Core'),
 ...[['biology','Biology'],['chemistry','Chemistry'],['physics','Physics'],['agriculture','Agriculture'],['further-maths','Further Mathematics'],['physical-education','Physical Education'],['health','Health Education'],['food','Foods & Nutrition'],['geography','Geography'],['drawing','Technical Drawing']].map(([id,n])=>subject(id,n,'Science')),
 ...[['history','Nigerian History'],['government','Government'],['crs','Christian Religious Studies'],['islam','Islamic Studies'],['languages','Nigerian Languages'],['french','French'],['arabic','Arabic'],['visual-arts','Visual Arts'],['music','Music'],['literature','Literature in English'],['home-management','Home Management'],['catering','Catering Craft']].map(([id,n])=>subject(id,n,'Humanities')),
 ...[['accounting','Accounting'],['commerce','Commerce'],['marketing','Marketing'],['economics','Economics']].map(([id,n])=>subject(id,n,'Business')),
 ...trades
];
export const schoolLevels=Object.freeze(['JSS1','JSS2','JSS3','SS1','SS2','SS3']);
export const subjectOfferings=Object.freeze(Object.fromEntries(schoolLevels.map(l=>[l,Object.freeze(l.startsWith('JSS')?[...junior]:[...senior])])));
export const professionalOfferings=Object.freeze([subject('project','Project Management','Adult learning'),subject('data-analysis','Data Analysis','Adult learning'),subject('software','Software Development','Adult learning')]);
export const nigerianLanguageChoices=Object.freeze(['Yoruba','Igbo','Hausa']);
export const isLanguageLesson=lesson=>[...nigerianLanguageChoices,'Nigerian Languages','French','Arabic'].includes(lesson?.subject);
export function subjectIdFor(lesson){
 const aliases={'Mathematics':'maths','English Language':'english','Basic Science':'science','Digital Technologies':'digital','Physics':'physics','Economics':'economics','Biology':'biology','Project Management':'project','Nigerian History':'history','Social and Citizenship Studies':'citizenship','Citizenship and Heritage Studies':'citizenship','Chemistry':'chemistry','Government':'government','Commerce':'commerce','Solar photovoltaic installation and maintenance':'solar','Business Studies':'business','Physical & Health Education':'pe','Cultural & Creative Arts':'creative','French':'french','Agriculture':'agriculture','Geography':'geography','Accounting':'accounting','Marketing':'marketing','Literature in English':'literature','Technical Drawing':'drawing','Visual Arts':'visual-arts','Music':'music','Horticulture and crop production':'horticulture','Data Analysis':'data-analysis','Software Development':'software'};
 if(nigerianLanguageChoices.includes(lesson.subject))return 'languages';
 return aliases[lesson.subject]??subjectOfferings[lesson.level]?.find(s=>s.name===lesson.subject)?.id??null;
}
